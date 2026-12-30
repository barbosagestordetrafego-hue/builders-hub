/**
 * Tipos para a skill gt-puxa-dados-consolidados
 *
 * Consolidação de dados de Meta Ads, Google Ads, GA4 e Growth Pack
 */

export type DateRange = 15 | 30 | 90;
export type DataSource = 'meta' | 'google' | 'ga4' | 'growth_pack';
export type OutputFormat = 'json' | 'markdown' | 'csv' | 'html';

export interface ConsolidationParams {
  client_slug: string;
  days?: DateRange;
  sources?: DataSource[];
  format?: OutputFormat;
}

/**
 * Dados de uma plataforma de anúncios
 */
export interface MetricsData {
  status: 'OK' | 'ERROR' | 'PARTIAL';
  error?: string;
  spend: number;
  impressions: number;
  clicks: number;
  cpc: number;
  cpm: number;
  conversions: number;
  conversion_rate: number;
  roas: number;
  last_updated?: string;
}

/**
 * Dados GA4 (estrutura diferente)
 */
export interface GA4Data {
  status: 'OK' | 'ERROR' | 'PARTIAL';
  error?: string;
  sessions: number;
  users: number;
  bounce_rate: number;
  avg_session_duration: number;
  conversions: number;
  total_revenue: number;
  conversion_rate: number;
  last_updated?: string;
}

/**
 * Dados do Growth Pack (Google Sheets)
 */
export interface GrowthPackData {
  status: 'OK' | 'ERROR' | 'PARTIAL';
  error?: string;
  observations: string;
  last_update?: string;
  sync_status?: 'in_sync' | 'out_of_sync' | 'no_data';
}

/**
 * Período de dados
 */
export interface Period {
  start: string; // YYYY-MM-DD
  end: string;   // YYYY-MM-DD
  days: number;
}

/**
 * Resumo consolidado
 */
export interface SummaryMetrics {
  total_spend: number;
  total_conversions: number;
  total_revenue: number;
  roas: number;
  cost_per_conversion: number;
  cost_per_lead: number;
}

/**
 * Dados consolidados de todas as fontes
 */
export interface ConsolidatedMetrics {
  meta_ads?: MetricsData;
  google_ads?: MetricsData;
  ga4?: GA4Data;
  growth_pack?: GrowthPackData;
}

/**
 * Output da consolidação
 */
export interface ConsolidationResult {
  client: string;
  squad: string;
  period: Period;
  sources: {
    [key in DataSource]?: {
      status: 'OK' | 'ERROR' | 'PARTIAL';
      last_updated: string;
      data_points: number;
    };
  };
  consolidated: ConsolidatedMetrics;
  summary: SummaryMetrics;
}

/**
 * Estrutura de resposta da skill
 */
export interface SkillResponse {
  success: boolean;
  data?: ConsolidationResult;
  error?: string;
  metadata: {
    executed_at: string;
    duration_ms: number;
    format: OutputFormat;
  };
}

/**
 * Credenciais necessárias
 */
export interface Credentials {
  meta?: {
    token: string;
    pixel_id: string;
  };
  google?: {
    windsor_api_key?: string;
    ga4_property_id?: string;
    service_account?: string;
  };
  supabase?: {
    url: string;
    key: string;
  };
}
