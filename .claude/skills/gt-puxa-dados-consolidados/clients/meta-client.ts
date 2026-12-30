/**
 * Cliente Meta Graph API
 *
 * Puxa dados de Meta Ads (Facebook + Instagram)
 * Ref: https://developers.facebook.com/docs/graph-api
 *
 * Endpoints:
 * - GET /{ad_account_id}/insights
 * - GET /{ad_account_id}/campaigns
 * - GET /{campaign_id}/adsets
 */

import type { MetricsData, Period, Credentials } from '../types';

/**
 * Fetch com retry exponencial
 */
async function fetchWithRetry(url: string, maxRetries = 3): Promise<any> {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        if (response.status === 429 && i < maxRetries - 1) {
          const retryAfter = response.headers.get('retry-after') || String(1000 * Math.pow(2, i));
          await new Promise((resolve) => setTimeout(resolve, parseInt(retryAfter)));
          continue;
        }
        throw new Error(`HTTP ${response.status}: ${await response.text()}`);
      }

      return await response.json();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1000 * Math.pow(2, i)));
    }
  }
}

/**
 * Puxa dados de insights da Meta
 */
export async function fetchMetaMetrics(
  _clientSlug: string,
  period: Period,
  credentials: Credentials
): Promise<MetricsData> {
  if (!credentials.meta?.token) {
    console.error('❌ META_API_TOKEN não configurado');
    return {
      status: 'ERROR',
      error: 'META_API_TOKEN não configurado',
      spend: 0,
      impressions: 0,
      clicks: 0,
      cpc: 0,
      cpm: 0,
      conversions: 0,
      conversion_rate: 0,
      roas: 0,
    };
  }

  try {
    const token = credentials.meta.token;
    const pixelId = credentials.meta.pixel_id;

    // Meta Graph API endpoint
    // Nota: ad_account_id é necessário (vem de integração com Pixel)
    // Formato: act_XXXXXXXXXXXXX
    const adAccountId = pixelId;

    if (!adAccountId) {
      throw new Error('META_AD_ACCOUNT_ID ou META_PIXEL_ID não configurado');
    }

    // Formatar datas pra Meta (ISO 8601)
    const dateStart = period.start;
    const dateEnd = period.end;

    // Campos que queremos da API
    const fields = 'spend,impressions,clicks,cpc,cpm,conversions,conversion_rate,purchase_roas';

    // URL do endpoint
    const url = new URL(`https://graph.instagram.com/v18.0/${adAccountId}/insights`);
    url.searchParams.append('access_token', token);
    url.searchParams.append('fields', fields);
    url.searchParams.append('date_start', dateStart);
    url.searchParams.append('date_end', dateEnd);
    url.searchParams.append('time_range', JSON.stringify({ since: dateStart, until: dateEnd }));

    console.log(`  🔄 Chamando Meta Graph API v18.0/${adAccountId}/insights`);

    const response = await fetchWithRetry(url.toString());

    // Parse da resposta
    if (!response.data || response.data.length === 0) {
      console.warn('⚠️  Meta retornou dados vazios');
      return {
        status: 'PARTIAL',
        error: 'Sem dados no período',
        spend: 0,
        impressions: 0,
        clicks: 0,
        cpc: 0,
        cpm: 0,
        conversions: 0,
        conversion_rate: 0,
        roas: 0,
      };
    }

    // Agregar dados (pode ter múltiplos registros por dia)
    const aggregated = {
      spend: 0,
      impressions: 0,
      clicks: 0,
      conversions: 0,
      purchase_roas: 0,
    };

    response.data.forEach((row: any) => {
      aggregated.spend += parseFloat(row.spend || 0);
      aggregated.impressions += parseInt(row.impressions || 0);
      aggregated.clicks += parseInt(row.clicks || 0);
      aggregated.conversions += parseInt(row.conversions || 0);
      aggregated.purchase_roas = parseFloat(row.purchase_roas || 0);
    });

    // Calcular CPC, CPM
    const cpc = aggregated.clicks > 0 ? aggregated.spend / aggregated.clicks : 0;
    const cpm = aggregated.impressions > 0 ? (aggregated.spend / aggregated.impressions) * 1000 : 0;
    const conversionRate =
      aggregated.clicks > 0 ? (aggregated.conversions / aggregated.clicks) * 100 : 0;

    const data: MetricsData = {
      status: 'OK',
      spend: Math.round(aggregated.spend * 100) / 100,
      impressions: aggregated.impressions,
      clicks: aggregated.clicks,
      cpc: Math.round(cpc * 100) / 100,
      cpm: Math.round(cpm * 100) / 100,
      conversions: aggregated.conversions,
      conversion_rate: Math.round(conversionRate * 100) / 100,
      roas: Math.round(aggregated.purchase_roas * 100) / 100,
      last_updated: new Date().toISOString(),
    };

    console.log(`  ✅ Meta Ads (${period.start} a ${period.end})`);
    console.log(
      `     Gasto: R$ ${data.spend.toFixed(2)} | ` +
        `Impressões: ${data.impressions} | ` +
        `Conversões: ${data.conversions} | ` +
        `ROAS: ${data.roas}x`
    );

    return data;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';

    console.error(`❌ Erro ao buscar Meta Ads: ${errorMessage}`);

    return {
      status: 'ERROR',
      error: `Falha ao buscar Meta Ads: ${errorMessage}`,
      spend: 0,
      impressions: 0,
      clicks: 0,
      cpc: 0,
      cpm: 0,
      conversions: 0,
      conversion_rate: 0,
      roas: 0,
    };
  }
}

/**
 * Puxa lista de campanhas da Meta
 */
export async function fetchMetaCampaigns(
  credentials: Credentials,
  adAccountId: string
): Promise<any[]> {
  if (!credentials.meta?.token) {
    return [];
  }

  try {
    const token = credentials.meta.token;
    const url = new URL(`https://graph.instagram.com/v18.0/${adAccountId}/campaigns`);
    url.searchParams.append('access_token', token);
    url.searchParams.append('fields', 'id,name,status,objective,budget,created_time');

    const response = await fetchWithRetry(url.toString(), 3);
    return response.data || [];
  } catch (error) {
    console.error('Erro ao buscar campanhas:', error);
    return [];
  }
}
