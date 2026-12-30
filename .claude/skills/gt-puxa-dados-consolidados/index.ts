/**
 * gt-puxa-dados-consolidados
 *
 * Consolida dados de Meta Ads, Google Ads, GA4 e Growth Pack
 * em um único JSON estruturado.
 */

import { format, subDays, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

import type {
  ConsolidationParams,
  ConsolidationResult,
  Credentials,
  DateRange,
  Period,
  SkillResponse,
  SummaryMetrics,
} from './types';

import { fetchMetaMetrics } from './clients/meta-client';
import { fetchGoogleMetrics } from './clients/google-client';
import { fetchGA4Metrics } from './clients/ga4-client';
import { fetchGrowthPackData } from './clients/sheets-client';
import { validateClient } from './utils/validation';
import { calculateSummary } from './utils/consolidate';

/**
 * Carrega credenciais do .env
 */
function loadCredentials(): Credentials {
  return {
    meta: {
      token: process.env.META_API_TOKEN || '',
      pixel_id: process.env.META_PIXEL_ID || '',
    },
    google: {
      windsor_api_key: process.env.WINDSOR_API_KEY || '',
      ga4_property_id: process.env.GA4_PROPERTY_ID || '',
      service_account: process.env.GOOGLE_SERVICE_ACCOUNT || '',
    },
    supabase: {
      url: process.env.SUPABASE_URL || '',
      key: process.env.SUPABASE_KEY || '',
    },
  };
}

/**
 * Calcula período baseado em dias
 */
function calculatePeriod(days: DateRange): Period {
  const end = new Date();
  const start = subDays(end, days);

  return {
    start: format(start, 'yyyy-MM-dd'),
    end: format(end, 'yyyy-MM-dd'),
    days,
  };
}

/**
 * Função principal de consolidação
 */
async function consolidateData(params: ConsolidationParams): Promise<ConsolidationResult> {
  const startTime = Date.now();
  const credentials = loadCredentials();

  const {
    client_slug,
    days = 30,
    sources = ['meta', 'google', 'ga4', 'growth_pack'],
  } = params;

  // Validar cliente
  const clientName = await validateClient(client_slug);

  if (!clientName) {
    throw new Error(`Cliente não encontrado: ${client_slug}`);
  }

  const period = calculatePeriod(days);

  console.log(`\n📊 Consolidando dados de ${clientName}`);
  console.log(`📅 Período: ${period.start} a ${period.end}`);
  console.log(`📡 Fontes: ${sources.join(', ')}\n`);

  const result: ConsolidationResult = {
    client: clientName,
    squad: 'ROI WOLVES',
    period,
    sources: {},
    consolidated: {},
    summary: {
      total_spend: 0,
      total_conversions: 0,
      total_revenue: 0,
      roas: 0,
      cost_per_conversion: 0,
      cost_per_lead: 0,
    },
  };

  // Fetch paralelo de todas as fontes
  const promises: Promise<void>[] = [];

  if (sources.includes('meta')) {
    promises.push(
      fetchMetaMetrics(client_slug, period, credentials)
        .then((data) => {
          result.consolidated.meta_ads = data;
          result.sources.meta = {
            status: data.status,
            last_updated: data.last_updated || new Date().toISOString(),
            data_points: 1,
          };
          console.log('✅ Meta Ads carregado');
        })
        .catch((error) => {
          console.error('❌ Erro ao carregar Meta Ads:', error.message);
          result.sources.meta = {
            status: 'ERROR',
            last_updated: new Date().toISOString(),
            data_points: 0,
          };
        })
    );
  }

  if (sources.includes('google')) {
    promises.push(
      fetchGoogleMetrics(client_slug, period, credentials)
        .then((data) => {
          result.consolidated.google_ads = data;
          result.sources.google = {
            status: data.status,
            last_updated: data.last_updated || new Date().toISOString(),
            data_points: 1,
          };
          console.log('✅ Google Ads carregado');
        })
        .catch((error) => {
          console.error('❌ Erro ao carregar Google Ads:', error.message);
          result.sources.google = {
            status: 'ERROR',
            last_updated: new Date().toISOString(),
            data_points: 0,
          };
        })
    );
  }

  if (sources.includes('ga4')) {
    promises.push(
      fetchGA4Metrics(client_slug, period, credentials)
        .then((data) => {
          result.consolidated.ga4 = data;
          result.sources.ga4 = {
            status: data.status,
            last_updated: data.last_updated || new Date().toISOString(),
            data_points: 1,
          };
          console.log('✅ GA4 carregado');
        })
        .catch((error) => {
          console.error('❌ Erro ao carregar GA4:', error.message);
          result.sources.ga4 = {
            status: 'ERROR',
            last_updated: new Date().toISOString(),
            data_points: 0,
          };
        })
    );
  }

  if (sources.includes('growth_pack')) {
    promises.push(
      fetchGrowthPackData(client_slug, period, credentials)
        .then((data) => {
          result.consolidated.growth_pack = data;
          result.sources.growth_pack = {
            status: data.status,
            last_updated: data.last_update || new Date().toISOString(),
            data_points: 1,
          };
          console.log('✅ Growth Pack carregado');
        })
        .catch((error) => {
          console.error('❌ Erro ao carregar Growth Pack:', error.message);
          result.sources.growth_pack = {
            status: 'ERROR',
            last_updated: new Date().toISOString(),
            data_points: 0,
          };
        })
    );
  }

  // Aguardar todos os fetches
  await Promise.allSettled(promises);

  // Calcular resumo
  result.summary = calculateSummary(result.consolidated);

  const duration = Date.now() - startTime;
  console.log(`\n⏱️  Tempo total: ${duration}ms`);

  return result;
}

/**
 * Exportar resultado em JSON
 */
export async function run(params: ConsolidationParams): Promise<SkillResponse> {
  const startTime = Date.now();

  try {
    const data = await consolidateData(params);

    return {
      success: true,
      data,
      metadata: {
        executed_at: new Date().toISOString(),
        duration_ms: Date.now() - startTime,
        format: params.format || 'json',
      },
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';

    return {
      success: false,
      error: errorMessage,
      metadata: {
        executed_at: new Date().toISOString(),
        duration_ms: Date.now() - startTime,
        format: params.format || 'json',
      },
    };
  }
}

// Exports
export { type ConsolidationParams, type ConsolidationResult, type SkillResponse };
