/**
 * Cliente Google Ads (API direta, sem Windsor)
 *
 * Windsor foi descontinuado (confirmado por Vitor 28/07/2026). Este client
 * chama a Google Ads API REST diretamente, usando as credenciais OAuth de
 * cada cliente (customer id, developer token, client id/secret/refresh
 * token) já salvas no .env do cliente.
 *
 * Ref: https://developers.google.com/google-ads/api/rest/overview
 */

import type { MetricsData, Period, Credentials } from '../types';

const GOOGLE_ADS_API_VERSION = process.env.GOOGLE_ADS_API_VERSION || 'v25';
const GOOGLE_ADS_LOGIN_CUSTOMER_ID = process.env.GOOGLE_ADS_LOGIN_CUSTOMER_ID || '';

interface GoogleAdsCredentials {
  customerId: string;
  developerToken: string;
  oauthClientId: string;
  oauthClientSecret: string;
  oauthRefreshToken: string;
}

/**
 * Carrega credenciais diretas do Google Ads a partir do .env do cliente
 */
function loadGoogleAdsCredentials(): GoogleAdsCredentials | null {
  const customerId = (process.env.GOOGLE_ADS_CUSTOMER_ID || '').replace(/-/g, '');
  const developerToken = process.env.GOOGLE_ADS_DEVELOPER_TOKEN || '';
  const oauthClientId = process.env.GOOGLE_ADS_OAUTH_CLIENT_ID || '';
  const oauthClientSecret = process.env.GOOGLE_ADS_OAUTH_CLIENT_SECRET || '';
  const oauthRefreshToken = process.env.GOOGLE_ADS_OAUTH_REFRESH_TOKEN || '';

  if (!customerId || !developerToken || !oauthClientId || !oauthClientSecret || !oauthRefreshToken) {
    return null;
  }

  return { customerId, developerToken, oauthClientId, oauthClientSecret, oauthRefreshToken };
}

/**
 * Troca o refresh_token por um access_token de curta duração
 */
async function getAccessToken(creds: GoogleAdsCredentials): Promise<string> {
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: creds.oauthClientId,
      client_secret: creds.oauthClientSecret,
      refresh_token: creds.oauthRefreshToken,
      grant_type: 'refresh_token',
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Falha ao renovar access token OAuth: HTTP ${response.status} — ${text}`);
  }

  const data = await response.json();
  return data.access_token;
}

/**
 * Executa uma query GAQL via googleAds:search
 */
async function searchGoogleAds(creds: GoogleAdsCredentials, accessToken: string, query: string): Promise<any> {
  const url = `https://googleads.googleapis.com/${GOOGLE_ADS_API_VERSION}/customers/${creds.customerId}/googleAds:search`;

  const headers: Record<string, string> = {
    Authorization: `Bearer ${accessToken}`,
    'developer-token': creds.developerToken,
    'Content-Type': 'application/json',
  };

  if (GOOGLE_ADS_LOGIN_CUSTOMER_ID) {
    headers['login-customer-id'] = GOOGLE_ADS_LOGIN_CUSTOMER_ID;
  }

  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify({ query }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`HTTP ${response.status}: ${text}`);
  }

  return response.json();
}

/**
 * Puxa métricas agregadas de Google Ads no período, direto da API
 */
export async function fetchGoogleMetrics(
  _clientSlug: string,
  period: Period,
  _credentials: Credentials
): Promise<MetricsData> {
  const creds = loadGoogleAdsCredentials();

  if (!creds) {
    console.error('❌ Credenciais Google Ads incompletas');
    return {
      status: 'ERROR',
      error:
        'Credenciais Google Ads incompletas — verifique GOOGLE_ADS_CUSTOMER_ID, GOOGLE_ADS_DEVELOPER_TOKEN, GOOGLE_ADS_OAUTH_CLIENT_ID/SECRET/REFRESH_TOKEN no .env do cliente',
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
    const accessToken = await getAccessToken(creds);

    const query = `
      SELECT
        metrics.cost_micros,
        metrics.impressions,
        metrics.clicks,
        metrics.conversions,
        metrics.conversions_value
      FROM customer
      WHERE segments.date BETWEEN '${period.start}' AND '${period.end}'
    `.trim();

    console.log(`  🔄 Chamando Google Ads API ${GOOGLE_ADS_API_VERSION} direto (customer ${creds.customerId})`);

    const response = await searchGoogleAds(creds, accessToken, query);
    const rows = response.results || [];

    if (rows.length === 0) {
      console.warn('⚠️  Google Ads retornou dados vazios');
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

    const aggregated = rows.reduce(
      (acc: any, row: any) => {
        acc.costMicros += Number(row.metrics?.costMicros || 0);
        acc.impressions += Number(row.metrics?.impressions || 0);
        acc.clicks += Number(row.metrics?.clicks || 0);
        acc.conversions += Number(row.metrics?.conversions || 0);
        acc.conversionsValue += Number(row.metrics?.conversionsValue || 0);
        return acc;
      },
      { costMicros: 0, impressions: 0, clicks: 0, conversions: 0, conversionsValue: 0 }
    );

    const spend = aggregated.costMicros / 1_000_000;
    const cpc = aggregated.clicks > 0 ? spend / aggregated.clicks : 0;
    const cpm = aggregated.impressions > 0 ? (spend / aggregated.impressions) * 1000 : 0;
    const conversionRate = aggregated.clicks > 0 ? (aggregated.conversions / aggregated.clicks) * 100 : 0;
    const roas = spend > 0 ? aggregated.conversionsValue / spend : 0;

    const result: MetricsData = {
      status: 'OK',
      spend: Math.round(spend * 100) / 100,
      impressions: aggregated.impressions,
      clicks: aggregated.clicks,
      cpc: Math.round(cpc * 100) / 100,
      cpm: Math.round(cpm * 100) / 100,
      conversions: Math.round(aggregated.conversions * 100) / 100,
      conversion_rate: Math.round(conversionRate * 100) / 100,
      roas: Math.round(roas * 100) / 100,
      last_updated: new Date().toISOString(),
    };

    console.log(`  ✅ Google Ads (${period.start} a ${period.end})`);
    console.log(
      `     Gasto: R$ ${result.spend.toFixed(2)} | ` +
        `Impressões: ${result.impressions} | ` +
        `Conversões: ${result.conversions} | ` +
        `ROAS: ${result.roas}x`
    );

    return result;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';

    console.error(`❌ Erro ao buscar Google Ads: ${errorMessage}`);

    return {
      status: 'ERROR',
      error: `Falha ao buscar Google Ads: ${errorMessage}`,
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
 * Puxa lista de campanhas Google Ads
 */
export async function fetchGoogleCampaigns(_credentials: Credentials): Promise<any[]> {
  const creds = loadGoogleAdsCredentials();
  if (!creds) return [];

  try {
    const accessToken = await getAccessToken(creds);
    const query = `
      SELECT campaign.id, campaign.name, campaign.status, metrics.cost_micros, metrics.clicks, metrics.impressions
      FROM campaign
      WHERE campaign.status != 'REMOVED'
    `.trim();
    const response = await searchGoogleAds(creds, accessToken, query);
    return response.results || [];
  } catch (error) {
    console.error('Erro ao buscar campanhas:', error);
    return [];
  }
}
