import * as z from 'zod/v4';
import { MetaAdsClient } from './client.mjs';
import { dateRange, metaDateRange } from '../analytics/dates.mjs';
import { READ_ANNOTATIONS, writeAnnotations, writeSchema, assertWriteExecution } from '../safety/policy.mjs';
import { safe } from '../tools/helpers.mjs';

const accountId = z.string().regex(/^(act_)?\d{6,20}$/).optional();
const accountRequired = z.string().regex(/^(act_)?\d{6,20}$/);
const automaticCreativeFeatureNames = [
  'advantage_plus_creative',
  'inline_comment',
  'standard_enhancements',
  'text_optimizations',
  'text_translation',
  'video_auto_crop',
  'video_filtering',
];
const dates = {
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
};

function register(server, name, title, description, inputSchema, handler, annotations = READ_ANNOTATIONS) {
  server.registerTool(name, { title, description, inputSchema, annotations }, safe(handler));
}

export function registerMetaTools(server) {
  const meta = new MetaAdsClient();
  const resolveAccount = (input) => meta.adAccountId(input.adAccountId);

  register(server, 'meta_list_businesses', 'Meta Ads: listar businesses', 'READ: lista Business Managers acessíveis pelo token Meta.', z.object({}), async () => {
    const businesses = await meta.paginate('me/businesses', { params: { fields: 'id,name,verification_status' } });
    if (businesses.length > 0) return { platform: 'meta', businesses };

    // Alguns System User tokens não expõem /me/businesses, mas retornam o
    // Business Manager dentro do campo business das contas de anúncios.
    const accounts = await meta.paginate('me/adaccounts', {
      params: { fields: 'business{id,name,verification_status}' },
    });
    const unique = new Map();
    for (const account of accounts) {
      if (account.business?.id) unique.set(account.business.id, account.business);
    }
    return { platform: 'meta', businesses: [...unique.values()] };
  });

  register(server, 'meta_list_ad_accounts', 'Meta Ads: listar contas', 'READ: lista contas de anúncios acessíveis, com status, moeda e timezone.', z.object({ businessId: z.string().optional() }), async (input) => {
    const path = input.businessId ? `${input.businessId}/owned_ad_accounts` : 'me/adaccounts';
    return {
      platform: 'meta',
      adAccounts: await meta.paginate(path, { params: { fields: 'id,name,account_status,currency,timezone_name,business,amount_spent' } }),
    };
  });

  register(server, 'meta_get_ad_account', 'Meta Ads: detalhar conta', 'READ: retorna os dados de uma conta Meta Ads.', z.object({ adAccountId: accountRequired }), async (input) => {
    const account = await meta.request(resolveAccount(input), {
      params: { fields: 'id,name,account_status,currency,timezone_name,business,amount_spent,spend_cap' },
    });
    return { platform: 'meta', account };
  });

  register(server, 'meta_list_campaigns', 'Meta Ads: listar campanhas', 'READ: lista campanhas da conta Meta Ads.', z.object({
    adAccountId: accountId,
    effectiveStatus: z.array(z.string()).optional(),
  }), async (input) => ({
    platform: 'meta',
    campaigns: await meta.paginate(`${resolveAccount(input)}/campaigns`, {
      params: {
        fields: 'id,name,status,objective,daily_budget,lifetime_budget,buying_type,created_time,updated_time,effective_status',
        ...(input.effectiveStatus ? { effective_status: input.effectiveStatus } : {}),
      },
    }),
  }));

  register(server, 'meta_list_adsets', 'Meta Ads: listar ad sets', 'READ: lista conjuntos de anúncios e seus orçamentos.', z.object({
    adAccountId: accountId,
    campaignId: z.string().optional(),
  }), async (input) => ({
    platform: 'meta',
    adsets: await meta.paginate(input.campaignId ? `${input.campaignId}/adsets` : `${resolveAccount(input)}/adsets`, {
      params: { fields: 'id,name,status,campaign_id,daily_budget,lifetime_budget,bid_strategy,targeting,start_time,end_time' },
    }),
  }));

  register(server, 'meta_list_ads', 'Meta Ads: listar anúncios', 'READ: lista anúncios por conta, campanha ou ad set.', z.object({
    adAccountId: accountId,
    campaignId: z.string().optional(),
    adsetId: z.string().optional(),
  }), async (input) => ({
    platform: 'meta',
    ads: await meta.paginate(input.adsetId ? `${input.adsetId}/ads` : input.campaignId ? `${input.campaignId}/ads` : `${resolveAccount(input)}/ads`, {
      params: { fields: 'id,name,status,adset_id,campaign_id,creative,effective_status' },
    }),
  }));

  register(server, 'meta_get_insights', 'Meta Ads: insights', 'READ: retorna insights por campanha, ad set ou anúncio no período informado.', z.object({
    adAccountId: accountId,
    ...dates,
    level: z.enum(['account', 'campaign', 'adset', 'ad']).default('campaign'),
    fields: z.array(z.string()).optional(),
  }), async (input) => {
    const range = dateRange(input.startDate, input.endDate);
    const fields = input.fields?.join(',') || 'campaign_id,campaign_name,adset_id,adset_name,ad_id,ad_name,spend,impressions,reach,clicks,ctr,cpc,cpm,frequency,actions,cost_per_action_type,purchase_roas';
    return {
      platform: 'meta',
      range,
      insights: await meta.paginate(`${resolveAccount(input)}/insights`, {
        params: { fields, level: input.level, time_range: metaDateRange(range), limit: 500 },
      }),
    };
  });

  register(server, 'meta_list_pixels', 'Meta Ads: listar pixels', 'READ: lista pixels pertencentes a um Business Manager.', z.object({ businessId: z.string().optional() }), async (input) => ({
    platform: 'meta',
    pixels: await meta.paginate(`${input.businessId || 'me'}/owned_pixels`, { params: { fields: 'id,name,creation_time,last_fired_time,code' } }),
  }));

  register(server, 'meta_get_conversions', 'Meta Ads: conversões', 'READ: retorna eventos de conversão e ações registradas nos insights.', z.object({
    adAccountId: accountId,
    ...dates,
    level: z.enum(['account', 'campaign', 'adset', 'ad']).default('campaign'),
  }), async (input) => {
    const range = dateRange(input.startDate, input.endDate);
    return {
      platform: 'meta',
      range,
      conversions: await meta.paginate(`${resolveAccount(input)}/insights`, {
        params: {
          fields: 'campaign_id,campaign_name,spend,actions,action_values,conversions,cost_per_action_type',
          level: input.level,
          time_range: metaDateRange(range),
          limit: 500,
        },
      }),
    };
  });

  const write = (name, title, description, schema, handler, destructive = false) => register(
    server,
    name,
    title,
    `WRITE${destructive ? '/DESTRUCTIVE' : ''}: ${description} Exige confirm=true; sem execute=true o MCP faz somente preview.`,
    schema,
    handler,
    writeAnnotations({ destructive }),
  );
  const base = { adAccountId: accountRequired };

  write('meta_disable_automatic_creative_features', 'Meta Ads: desativar sugestões automáticas', 'desativa as melhorias automáticas disponíveis nos criativos dos anúncios ativos.', writeSchema(z, {
    ...base,
    adIds: z.array(z.string().min(1)).optional(),
  }, 'os anúncios ativos e seus criativos'), async (input) => {
    const execute = assertWriteExecution(input, 'meta_disable_automatic_creative_features');
    if (execute) {
      throw new Error('A Meta Graph API não aplica degrees_of_freedom_spec em criativos existentes; faça esta alteração pelo editor do Ads Manager, que é o caminho suportado.');
    }
    const selectedAdIds = input.adIds ? new Set(input.adIds) : null;
    const ads = await meta.paginate(`${resolveAccount(input)}/ads`, {
      params: { fields: 'id,name,status,effective_status,creative{id}', limit: 500 },
    });
    const activeAds = ads.filter((ad) => ad.effective_status === 'ACTIVE' && (!selectedAdIds || selectedAdIds.has(ad.id)));
    const changes = [];
    const skipped = [];
    const creativeIds = new Set();

    for (const ad of activeAds) {
      const creativeId = ad.creative?.id;
      if (!creativeId || creativeIds.has(creativeId)) continue;
      creativeIds.add(creativeId);
      const creative = await meta.request(creativeId, {
        params: { fields: 'id,name,degrees_of_freedom_spec' },
      });
      const currentSpec = creative.degrees_of_freedom_spec;
      const currentFeatures = currentSpec?.creative_features_spec;
      if (!currentFeatures) {
        skipped.push({ adId: ad.id, adName: ad.name, creativeId, reason: 'Meta não expôs creative_features_spec para este criativo.' });
        continue;
      }

      const nextSpec = JSON.parse(JSON.stringify(currentSpec));
      for (const featureName of automaticCreativeFeatureNames) {
        if (nextSpec.creative_features_spec[featureName]) {
          nextSpec.creative_features_spec[featureName].enroll_status = 'OPT_OUT';
        }
      }
      const textCustomizations = nextSpec.creative_features_spec.text_optimizations?.customizations;
      if (textCustomizations?.text_extraction) {
        textCustomizations.text_extraction.enroll_status = 'OPT_OUT';
      }

      const currentJson = JSON.stringify(currentSpec);
      const nextJson = JSON.stringify(nextSpec);
      if (currentJson === nextJson) {
        skipped.push({ adId: ad.id, adName: ad.name, creativeId, reason: 'Todos os recursos automáticos já estavam em OPT_OUT.' });
        continue;
      }
      changes.push({
        adId: ad.id,
        adName: ad.name,
        creativeName: creative.name,
        creativeId,
        currentFeatures,
        nextFeatures: nextSpec.creative_features_spec,
        body: { name: creative.name, degrees_of_freedom_spec: JSON.stringify(nextSpec) },
      });
    }

    if (!execute) {
      return {
        executed: false,
        dryRun: true,
        accountId: resolveAccount(input),
        activeAdsCount: activeAds.length,
        changes,
        skipped,
      };
    }

    const results = [];
    for (const change of changes) {
      results.push({
        adId: change.adId,
        adName: change.adName,
        creativeName: change.creativeName,
        creativeId: change.creativeId,
        result: await meta.request(change.creativeId, { method: 'POST', body: change.body }),
      });
    }
    return {
      executed: true,
      accountId: resolveAccount(input),
      activeAdsCount: activeAds.length,
      changedCount: results.length,
      results,
      skipped,
    };
  }, true);

  write('meta_create_campaign', 'Meta Ads: criar campanha', 'cria uma campanha Meta pausada por padrão.', writeSchema(z, {
    ...base,
    name: z.string().min(1),
    objective: z.string().min(1),
    status: z.enum(['PAUSED', 'ACTIVE']).default('PAUSED'),
    specialAdCategories: z.array(z.string()).default([]),
  }, 'a conta Meta e a nova campanha'), async (input) => {
    const execute = assertWriteExecution(input, 'meta_create_campaign');
    const body = {
      name: input.name,
      objective: input.objective,
      status: input.status,
      special_ad_categories: JSON.stringify(input.specialAdCategories),
    };
    if (!execute) return { executed: false, dryRun: true, request: { path: `${resolveAccount(input)}/campaigns`, body } };
    return { executed: true, result: await meta.request(`${resolveAccount(input)}/campaigns`, { method: 'POST', body }) };
  });

  write('meta_update_campaign', 'Meta Ads: atualizar campanha', 'atualiza campos de uma campanha Meta Ads.', writeSchema(z, {
    ...base,
    campaignId: z.string().min(1),
    name: z.string().min(1).optional(),
    objective: z.string().optional(),
    status: z.enum(['PAUSED', 'ACTIVE', 'DELETED']).optional(),
  }, 'a campanha Meta Ads'), async (input) => {
    const execute = assertWriteExecution(input, 'meta_update_campaign');
    const body = Object.fromEntries(Object.entries({ name: input.name, objective: input.objective, status: input.status }).filter(([, value]) => value !== undefined));
    if (!execute) return { executed: false, dryRun: true, request: { path: input.campaignId, body } };
    return { executed: true, result: await meta.request(input.campaignId, { method: 'POST', body }) };
  });

  for (const [name, status, label] of [['meta_pause_campaign', 'PAUSED', 'pausar'], ['meta_enable_campaign', 'ACTIVE', 'ativar']]) {
    write(name, `Meta Ads: ${label} campanha`, `${label} a campanha Meta indicada.`, writeSchema(z, {
      ...base,
      campaignId: z.string().min(1),
    }, 'a campanha Meta Ads'), async (input) => {
      const execute = assertWriteExecution(input, name);
      if (!execute) return { executed: false, dryRun: true, request: { path: input.campaignId, body: { status } } };
      return { executed: true, result: await meta.request(input.campaignId, { method: 'POST', body: { status } }) };
    }, name === 'meta_pause_campaign');
  }

  write('meta_create_adset', 'Meta Ads: criar ad set', 'cria um conjunto de anúncios pausado.', writeSchema(z, {
    ...base,
    campaignId: z.string().min(1),
    name: z.string().min(1),
    dailyBudget: z.coerce.number().int().positive(),
    billingEvent: z.string().default('IMPRESSIONS'),
    optimizationGoal: z.string().default('LINK_CLICKS'),
    targeting: z.record(z.string(), z.unknown()).default({}),
  }, 'a conta e o novo ad set Meta'), async (input) => {
    const execute = assertWriteExecution(input, 'meta_create_adset');
    const body = {
      campaign_id: input.campaignId,
      name: input.name,
      daily_budget: String(input.dailyBudget),
      billing_event: input.billingEvent,
      optimization_goal: input.optimizationGoal,
      targeting: JSON.stringify(input.targeting),
      status: 'PAUSED',
    };
    if (!execute) return { executed: false, dryRun: true, request: { path: `${resolveAccount(input)}/adsets`, body } };
    return { executed: true, result: await meta.request(`${resolveAccount(input)}/adsets`, { method: 'POST', body }) };
  });

  write('meta_create_ad', 'Meta Ads: criar anúncio', 'cria um anúncio Meta pausado a partir de um creative existente.', writeSchema(z, {
    ...base,
    adsetId: z.string().min(1),
    name: z.string().min(1),
    creativeId: z.string().min(1),
    status: z.enum(['PAUSED', 'ACTIVE']).default('PAUSED'),
  }, 'a conta e o novo anúncio Meta'), async (input) => {
    const execute = assertWriteExecution(input, 'meta_create_ad');
    const body = {
      adset_id: input.adsetId,
      name: input.name,
      creative: JSON.stringify({ creative_id: input.creativeId }),
      status: input.status,
    };
    if (!execute) return { executed: false, dryRun: true, request: { path: `${resolveAccount(input)}/ads`, body } };
    return {
      executed: true,
      result: await meta.request(`${resolveAccount(input)}/ads`, {
        method: 'POST',
        body,
      }),
    };
  });

  write('meta_update_budget', 'Meta Ads: atualizar orçamento', 'atualiza orçamento diário ou vitalício de campanha/ad set.', writeSchema(z, {
    ...base,
    entityId: z.string().min(1),
    dailyBudget: z.coerce.number().int().positive().optional(),
    lifetimeBudget: z.coerce.number().int().positive().optional(),
  }, 'a campanha ou ad set Meta'), async (input) => {
    const execute = assertWriteExecution(input, 'meta_update_budget');
    const body = Object.fromEntries(Object.entries({
      daily_budget: input.dailyBudget && String(input.dailyBudget),
      lifetime_budget: input.lifetimeBudget && String(input.lifetimeBudget),
    }).filter(([, value]) => value));
    if (!Object.keys(body).length) throw new Error('Informe dailyBudget ou lifetimeBudget.');
    if (!execute) return { executed: false, dryRun: true, request: { path: input.entityId, body } };
    return { executed: true, result: await meta.request(input.entityId, { method: 'POST', body }) };
  });

  return meta;
}
