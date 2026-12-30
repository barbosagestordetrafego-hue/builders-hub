import * as z from 'zod/v4';
import { GoogleAdsClient, campaignQuery } from './client.mjs';
import { dateRange, googleDateFilter } from '../analytics/dates.mjs';
import { READ_ANNOTATIONS, writeAnnotations, writeSchema, assertWriteExecution } from '../safety/policy.mjs';
import { safe } from '../tools/helpers.mjs';
import { normalizeCustomerId } from '../config.mjs';

const clientId = z.string().regex(/^\d{6,20}(-\d{3,4})?$/).optional().describe('Customer ID Google Ads, com ou sem hífens. O padrão usa a MCC existente.');
const customerInput = z.object({ customerId: clientId });
const dateInput = { startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(), endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional() };

function customer(input, google) { return normalizeCustomerId(input.customerId || google.config.loginCustomerId); }

function register(server, name, title, description, inputSchema, handler, annotations = READ_ANNOTATIONS) {
  server.registerTool(name, { title, description, inputSchema, annotations }, safe(handler));
}

function metricFields() {
  return 'metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.ctr, metrics.average_cpc';
}

export function registerGoogleTools(server) {
  const google = new GoogleAdsClient();

  register(server, 'google_list_customer_accounts', 'Google Ads: listar contas', 'READ: lista todas as contas Google Ads acessíveis pelo OAuth/MCC, incluindo nome, Customer ID, MCC relacionada, status, moeda e timezone.', customerInput, async (input) => ({ platform: 'google', accounts: await google.listCustomerAccounts(input.customerId) }));

  register(server, 'google_list_mcc_accounts', 'Google Ads: listar contas da MCC', 'READ: lista contas filhas e sub-MCCs visíveis a partir da MCC configurada.', customerInput, async (input) => {
    const accounts = await google.listCustomerAccounts(input.customerId);
    const root = normalizeCustomerId(input.customerId || google.config.loginCustomerId);
    return { platform: 'google', mccCustomerId: root, accounts: accounts.filter((account) => account.customerId !== root && account.managerCustomerId) };
  });

  register(server, 'google_get_account', 'Google Ads: detalhar conta', 'READ: retorna os dados cadastrais e de configuração de uma conta Google Ads.', z.object({ customerId: clientId }), async (input) => ({ platform: 'google', account: await google.account(customer(input, google)) }));

  register(server, 'google_list_campaigns', 'Google Ads: listar campanhas', 'READ: lista campanhas com status e métricas agregadas opcionais. Use status=ENABLED para campanhas ativas.', z.object({ ...customerInput.shape, status: z.enum(['ENABLED', 'PAUSED', 'REMOVED']).optional() }), async (input) => ({ platform: 'google', customerId: customer(input, google), campaigns: await google.search(customer(input, google), campaignQuery(input)) }));

  register(server, 'google_get_campaign', 'Google Ads: detalhar campanha', 'READ: retorna uma campanha específica por ID, sem abrir o navegador Google Ads.', z.object({ customerId: clientId, campaignId: z.coerce.number().int().positive() }), async (input) => ({ platform: 'google', campaigns: await google.search(customer(input, google), campaignQuery({ campaignId: input.campaignId })) }));

  register(server, 'google_list_ad_groups', 'Google Ads: listar grupos', 'READ: lista grupos de anúncios de uma conta, opcionalmente filtrados por campanha.', z.object({ ...customerInput.shape, campaignId: z.coerce.number().int().positive().optional() }), async (input) => {
    const where = input.campaignId ? `WHERE campaign.id = ${input.campaignId}` : '';
    return { platform: 'google', adGroups: await google.search(customer(input, google), `SELECT campaign.id, campaign.name, ad_group.id, ad_group.name, ad_group.status, ad_group.type, ad_group.cpc_bid_micros FROM ad_group ${where}`) };
  });

  register(server, 'google_list_ads', 'Google Ads: listar anúncios', 'READ: lista anúncios e seus textos/status por conta ou grupo.', z.object({ ...customerInput.shape, adGroupId: z.coerce.number().int().positive().optional() }), async (input) => {
    const where = input.adGroupId ? `WHERE ad_group.id = ${input.adGroupId}` : '';
    return { platform: 'google', ads: await google.search(customer(input, google), `SELECT campaign.id, campaign.name, ad_group.id, ad_group.name, ad_group_ad.ad.id, ad_group_ad.ad.type, ad_group_ad.status, ad_group_ad.ad.final_urls, ad_group_ad.ad.responsive_search_ad.headlines, ad_group_ad.ad.responsive_search_ad.descriptions FROM ad_group_ad ${where}`) };
  });

  register(server, 'google_list_keywords', 'Google Ads: listar palavras-chave', 'READ: lista keywords, correspondência, status e métricas por conta ou grupo.', z.object({ ...customerInput.shape, adGroupId: z.coerce.number().int().positive().optional() }), async (input) => {
    const where = input.adGroupId ? `WHERE ad_group.id = ${input.adGroupId}` : '';
    return { platform: 'google', keywords: await google.search(customer(input, google), `SELECT campaign.id, campaign.name, ad_group.id, ad_group.name, ad_group_criterion.criterion_id, ad_group_criterion.status, ad_group_criterion.negative, ad_group_criterion.keyword.text, ad_group_criterion.keyword.match_type, ${metricFields()} FROM keyword_view ${where}`) };
  });

  register(server, 'google_search_terms', 'Google Ads: termos de pesquisa', 'READ: mostra termos de pesquisa e métricas no período informado.', z.object({ ...customerInput.shape, ...dateInput, campaignId: z.coerce.number().int().positive().optional() }), async (input) => {
    const range = dateRange(input.startDate, input.endDate);
    const filters = [googleDateFilter(range), input.campaignId ? `campaign.id = ${input.campaignId}` : ''].filter(Boolean);
    return { platform: 'google', range, searchTerms: await google.search(customer(input, google), `SELECT campaign.id, campaign.name, ad_group.id, ad_group.name, search_term_view.search_term, search_term_view.status, ${metricFields()} FROM search_term_view WHERE ${filters.join(' AND ')}`) };
  });

  register(server, 'google_get_metrics', 'Google Ads: métricas', 'READ: retorna métricas agregadas por campanha, grupo ou keyword no período solicitado.', z.object({ ...customerInput.shape, ...dateInput, level: z.enum(['campaign', 'ad_group', 'keyword']).default('campaign'), campaignId: z.coerce.number().int().positive().optional() }), async (input) => {
    const range = dateRange(input.startDate, input.endDate);
    const source = input.level === 'ad_group' ? 'ad_group' : input.level === 'keyword' ? 'keyword_view' : 'campaign';
    const dimensions = input.level === 'campaign' ? 'campaign.id, campaign.name, campaign.status' : input.level === 'ad_group' ? 'campaign.id, campaign.name, ad_group.id, ad_group.name, ad_group.status' : 'campaign.id, campaign.name, ad_group.id, ad_group.name, ad_group_criterion.criterion_id, ad_group_criterion.keyword.text, ad_group_criterion.keyword.match_type';
    const filters = [googleDateFilter(range), input.campaignId ? `campaign.id = ${input.campaignId}` : ''].filter(Boolean);
    return { platform: 'google', range, level: input.level, metrics: await google.search(customer(input, google), `SELECT ${dimensions}, ${metricFields()} FROM ${source} WHERE ${filters.join(' AND ')}`) };
  });

  register(server, 'google_get_conversions', 'Google Ads: conversões', 'READ: lista ações de conversão configuradas e seus critérios de inclusão.', customerInput, async (input) => ({ platform: 'google', conversions: await google.search(customer(input, google), 'SELECT conversion_action.id, conversion_action.name, conversion_action.type, conversion_action.category, conversion_action.status, conversion_action.primary_for_goal, conversion_action.include_in_conversions_metric, conversion_action.counting_type FROM conversion_action') }));

  const writeBase = { customerId: z.string().regex(/^\d{6,20}(-\d{3,4})?$/) };
  const write = (name, title, description, schema, handler, destructive = false) => register(server, name, title, `WRITE${destructive ? '/DESTRUCTIVE' : ''}: ${description} A entidade e a conta precisam ser confirmadas explicitamente; sem execute=true o MCP apenas valida.`, schema, handler, writeAnnotations({ destructive }));

  write('google_create_campaign', 'Google Ads: criar campanha', 'cria uma campanha Search pausada por padrão e seu orçamento diário.', writeSchema(z, { ...writeBase, name: z.string().min(1), dailyBudgetMicros: z.coerce.number().int().positive(), status: z.enum(['PAUSED', 'ENABLED']).default('PAUSED'), biddingStrategyType: z.enum(['MAXIMIZE_CONVERSIONS', 'TARGET_CPA', 'MANUAL_CPC']).default('MAXIMIZE_CONVERSIONS'), finalUrl: z.string().url().optional() }, 'a conta Google Ads e a nova campanha'), async (input) => {
    const id = customer(input, google); const execute = assertWriteExecution(input, 'google_create_campaign');
    const budget = await google.mutate(id, 'campaignBudgets', [{ create: { name: `${input.name} | Budget`, amountMicros: String(input.dailyBudgetMicros), deliveryMethod: 'STANDARD' } }], { validateOnly: !execute });
    if (!execute) return { dryRun: true, budgetValidation: budget, next: 'A campanha será criada com status PAUSED quando execute=true.' };
    const budgetResource = budget.results?.[0]?.resourceName;
    const campaign = await google.mutate(id, 'campaigns', [{ create: { name: input.name, status: input.status, advertisingChannelType: 'SEARCH', campaignBudget: budgetResource, biddingStrategyType: input.biddingStrategyType, networkSettings: { targetGoogleSearch: true, targetSearchNetwork: false, targetContentNetwork: false, targetPartnerSearchNetwork: false } } }], { validateOnly: false });
    return { executed: true, budget, campaign };
  });

  write('google_update_campaign', 'Google Ads: atualizar campanha', 'atualiza nome, status ou estratégia de uma campanha específica.', writeSchema(z, { ...writeBase, campaignId: z.coerce.number().int().positive(), name: z.string().min(1).optional(), status: z.enum(['PAUSED', 'ENABLED']).optional(), biddingStrategyType: z.enum(['MAXIMIZE_CONVERSIONS', 'TARGET_CPA', 'MANUAL_CPC']).optional() }, 'a campanha Google Ads'), async (input) => {
    const fields = ['name', 'status', 'biddingStrategyType'].filter((field) => input[field] !== undefined);
    if (!fields.length) throw new Error('Informe pelo menos um campo para atualizar.');
    const id = customer(input, google); const execute = assertWriteExecution(input, 'google_update_campaign');
    const resourceName = `customers/${id}/campaigns/${input.campaignId}`;
    const update = { resourceName }; for (const field of fields) update[field] = input[field];
    return { executed: execute, result: await google.mutate(id, 'campaigns', [{ update, updateMask: fields.join(',') }], { validateOnly: !execute }) };
  });

  for (const [name, status, label] of [['google_pause_campaign', 'PAUSED', 'pausar'], ['google_enable_campaign', 'ENABLED', 'ativar']]) {
    write(name, `Google Ads: ${label} campanha`, `${label} a campanha indicada.`, writeSchema(z, { ...writeBase, campaignId: z.coerce.number().int().positive() }, 'a campanha Google Ads'), async (input) => {
      const id = customer(input, google); const execute = assertWriteExecution(input, name);
      return { executed: execute, result: await google.mutate(id, 'campaigns', [{ update: { resourceName: `customers/${id}/campaigns/${input.campaignId}`, status }, updateMask: 'status' }], { validateOnly: !execute }) };
    }, name === 'google_pause_campaign');
  }

  write('google_update_budget', 'Google Ads: atualizar orçamento', 'altera o orçamento diário de um budget existente.', writeSchema(z, { ...writeBase, budgetId: z.coerce.number().int().positive(), dailyBudgetMicros: z.coerce.number().int().positive() }, 'o orçamento Google Ads'), async (input) => {
    const id = customer(input, google); const execute = assertWriteExecution(input, 'google_update_budget');
    return { executed: execute, result: await google.mutate(id, 'campaignBudgets', [{ update: { resourceName: `customers/${id}/campaignBudgets/${input.budgetId}`, amountMicros: String(input.dailyBudgetMicros) }, updateMask: 'amount_micros' }], { validateOnly: !execute }) };
  });

  write('google_create_ad_group', 'Google Ads: criar grupo', 'cria um grupo de anúncios pausado em uma campanha.', writeSchema(z, { ...writeBase, campaignId: z.coerce.number().int().positive(), name: z.string().min(1), type: z.enum(['SEARCH_STANDARD', 'SEARCH_DYNAMIC_ADS']).default('SEARCH_STANDARD'), cpcBidMicros: z.coerce.number().int().positive().optional() }, 'a conta e o novo grupo Google Ads'), async (input) => {
    const id = customer(input, google); const execute = assertWriteExecution(input, 'google_create_ad_group');
    const create = { name: input.name, campaign: `customers/${id}/campaigns/${input.campaignId}`, status: 'PAUSED', type: input.type, ...(input.cpcBidMicros ? { cpcBidMicros: String(input.cpcBidMicros) } : {}) };
    return { executed: execute, result: await google.mutate(id, 'adGroups', [{ create }], { validateOnly: !execute }) };
  });

  write('google_create_ad', 'Google Ads: criar anúncio', 'cria um anúncio responsivo de pesquisa pausado.', writeSchema(z, { ...writeBase, adGroupId: z.coerce.number().int().positive(), headlines: z.array(z.string().min(1)).min(3).max(15), descriptions: z.array(z.string().min(1)).min(2).max(4), finalUrls: z.array(z.string().url()).min(1), path1: z.string().optional(), path2: z.string().optional() }, 'a conta e o novo anúncio Google Ads'), async (input) => {
    const id = customer(input, google); const execute = assertWriteExecution(input, 'google_create_ad');
    const create = { adGroup: `customers/${id}/adGroups/${input.adGroupId}`, status: 'PAUSED', ad: { finalUrls: input.finalUrls, responsiveSearchAd: { headlines: input.headlines.map((text) => ({ text })), descriptions: input.descriptions.map((text) => ({ text })), ...(input.path1 || input.path2 ? { path1: input.path1, path2: input.path2 } : {}) } } };
    return { executed: execute, result: await google.mutate(id, 'adGroupAds', [{ create }], { validateOnly: !execute }) };
  });

  write('google_add_keywords', 'Google Ads: adicionar keywords', 'adiciona palavras-chave em um grupo, pausadas por padrão.', writeSchema(z, { ...writeBase, adGroupId: z.coerce.number().int().positive(), keywords: z.array(z.object({ text: z.string().min(1), matchType: z.enum(['EXACT', 'PHRASE', 'BROAD']).default('PHRASE') })).min(1) }, 'a conta e o grupo Google Ads'), async (input) => {
    const id = customer(input, google); const execute = assertWriteExecution(input, 'google_add_keywords');
    const operations = input.keywords.map((keyword) => ({ create: { adGroup: `customers/${id}/adGroups/${input.adGroupId}`, status: 'PAUSED', keyword: { text: keyword.text, matchType: keyword.matchType } } }));
    return { executed: execute, result: await google.mutate(id, 'adGroupCriteria', operations, { validateOnly: !execute }) };
  });

  write('google_add_negative_keywords', 'Google Ads: adicionar negativas', 'adiciona termos como palavras-chave negativas no grupo informado.', writeSchema(z, { ...writeBase, adGroupId: z.coerce.number().int().positive(), keywords: z.array(z.object({ text: z.string().min(1), matchType: z.enum(['EXACT', 'PHRASE', 'BROAD']).default('PHRASE') })).min(1) }, 'a conta e o grupo Google Ads'), async (input) => {
    const id = customer(input, google); const execute = assertWriteExecution(input, 'google_add_negative_keywords');
    const operations = input.keywords.map((keyword) => ({ create: { adGroup: `customers/${id}/adGroups/${input.adGroupId}`, status: 'ENABLED', negative: true, keyword: { text: keyword.text, matchType: keyword.matchType } } }));
    return { executed: execute, result: await google.mutate(id, 'adGroupCriteria', operations, { validateOnly: !execute }) };
  });

  return google;
}
