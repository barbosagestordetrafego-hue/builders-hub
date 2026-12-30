/**
 * Lógica de consolidação e cálculos
 */

import type { ConsolidatedMetrics, SummaryMetrics } from '../types';

/**
 * Calcula métricas resumidas
 */
export function calculateSummary(
  consolidated: ConsolidatedMetrics
): SummaryMetrics {
  let totalSpend = 0;
  let totalConversions = 0;
  let totalRevenue = 0;

  // Soma de todas as plataformas
  if (consolidated.meta_ads && consolidated.meta_ads.status === 'OK') {
    totalSpend += consolidated.meta_ads.spend || 0;
    totalConversions += consolidated.meta_ads.conversions || 0;
  }

  if (consolidated.google_ads && consolidated.google_ads.status === 'OK') {
    totalSpend += consolidated.google_ads.spend || 0;
    totalConversions += consolidated.google_ads.conversions || 0;
  }

  if (consolidated.ga4 && consolidated.ga4.status === 'OK') {
    totalRevenue += consolidated.ga4.total_revenue || 0;
    // GA4 pode ter mais conversões
    if (consolidated.ga4.conversions > totalConversions) {
      totalConversions = consolidated.ga4.conversions;
    }
  }

  // NUNCA estimar receita quando nao ha dado real (GA4/ecommerce) — clientes
  // B2B/lead-gen sem revenue tracking (ex: Multidados TI, 0 vendas fechadas
  // no Q2) teriam ROAS fabricado do nada. Se totalRevenue continuar 0, o
  // ROAS abaixo tambem fica 0 — isso e o comportamento correto, nao um bug.

  // Calcular ROAS (so e diferente de 0 se houver receita real de alguma fonte)
  const roas = totalSpend > 0 && totalRevenue > 0 ? totalRevenue / totalSpend : 0;

  // Calcular custo por conversão
  const costPerConversion =
    totalConversions > 0 ? totalSpend / totalConversions : 0;

  return {
    total_spend: Math.round(totalSpend * 100) / 100,
    total_conversions: totalConversions,
    total_revenue: Math.round(totalRevenue * 100) / 100,
    roas: Math.round(roas * 100) / 100,
    cost_per_conversion: Math.round(costPerConversion * 100) / 100,
    cost_per_lead: Math.round(costPerConversion * 100) / 100, // Alias
  };
}

/**
 * Compara performance com período anterior
 * (Será usado em Fase 2)
 */
export function compareWithPreviousPeriod(
  current: SummaryMetrics,
  previous: SummaryMetrics
): { metric: string; current: number; previous: number; change: number }[] {
  return [
    {
      metric: 'Gasto',
      current: current.total_spend,
      previous: previous.total_spend,
      change:
        previous.total_spend > 0
          ? ((current.total_spend - previous.total_spend) / previous.total_spend) *
            100
          : 0,
    },
    {
      metric: 'Conversões',
      current: current.total_conversions,
      previous: previous.total_conversions,
      change:
        previous.total_conversions > 0
          ? ((current.total_conversions - previous.total_conversions) /
              previous.total_conversions) *
            100
          : 0,
    },
    {
      metric: 'ROAS',
      current: current.roas,
      previous: previous.roas,
      change: previous.roas > 0 ? ((current.roas - previous.roas) / previous.roas) * 100 : 0,
    },
    {
      metric: 'Custo/Conv',
      current: current.cost_per_conversion,
      previous: previous.cost_per_conversion,
      change:
        previous.cost_per_conversion > 0
          ? ((current.cost_per_conversion - previous.cost_per_conversion) /
              previous.cost_per_conversion) *
            100
          : 0,
    },
  ];
}

/**
 * Detecta anomalias nos dados
 */
export function detectAnomalies(summary: SummaryMetrics): string[] {
  const anomalies: string[] = [];

  if (summary.roas < 1.5) {
    anomalies.push(`⚠️  ROAS baixo (${summary.roas}x). Revisar estratégia de bidding.`);
  }

  if (summary.roas > 10) {
    anomalies.push(`✨ ROAS excelente (${summary.roas}x). Considerar aumentar budget.`);
  }

  if (summary.cost_per_conversion > 100) {
    anomalies.push(
      `⚠️  Custo/conversão alto (R$ ${summary.cost_per_conversion.toFixed(2)}). Revisar keywords.`
    );
  }

  return anomalies;
}

/**
 * Ranking de campanhas por ROAS (será usado em Fase 2)
 */
export function rankCampaignsByROAS(campaigns: any[]): any[] {
  return campaigns
    .map((c) => ({
      ...c,
      roas: c.revenue / c.spend || 0,
    }))
    .sort((a, b) => b.roas - a.roas);
}
