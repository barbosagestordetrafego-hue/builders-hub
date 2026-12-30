/**
 * Cliente GA4 Data API
 *
 * Puxa dados de Google Analytics 4
 * Ref: https://developers.google.com/analytics/devguides/reporting/data/v1
 *
 * Endpoints:
 * - POST /v1beta/properties/{property_id}:runReport
 * - POST /v1beta/properties/{property_id}:runRealtimeReport
 */

import type { GA4Data, Period, Credentials } from '../types';

/**
 * Troca refresh_token por access_token. GA4 Data API exige OAuth com escopo
 * analytics.readonly (ou analytics) — se o refresh token usado (ex: o do
 * Google Ads) nao tiver esse escopo concedido no consentimento original,
 * a chamada falha com 403/PERMISSION_DENIED mesmo com token valido.
 */
async function getAccessToken(): Promise<string> {
  const clientId = process.env.GOOGLE_ADS_OAUTH_CLIENT_ID || '';
  const clientSecret = process.env.GOOGLE_ADS_OAUTH_CLIENT_SECRET || '';
  const refreshToken = process.env.GOOGLE_ADS_OAUTH_REFRESH_TOKEN || '';

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error('Credenciais OAuth ausentes (reusando GOOGLE_ADS_OAUTH_* — nenhuma credencial dedicada de GA4 configurada)');
  }

  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    }),
  });

  if (!response.ok) {
    throw new Error(`Falha ao renovar access token OAuth: HTTP ${response.status} — ${await response.text()}`);
  }

  const data = await response.json();
  return data.access_token;
}

/**
 * Puxa dados de GA4
 */
export async function fetchGA4Metrics(
  _clientSlug: string,
  period: Period,
  credentials: Credentials
): Promise<GA4Data> {
  if (!credentials.google?.ga4_property_id) {
    console.error('❌ GA4_PROPERTY_ID não configurado');
    return {
      status: 'ERROR',
      error: 'GA4_PROPERTY_ID não configurado',
      sessions: 0,
      users: 0,
      bounce_rate: 0,
      avg_session_duration: 0,
      conversions: 0,
      total_revenue: 0,
      conversion_rate: 0,
    };
  }

  try {
    const propertyId = credentials.google.ga4_property_id || '';

    // GA4 Data API v1beta
    const url = `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`;

    console.log(`  🔄 Chamando GA4 Data API (property ${propertyId})`);

    const accessToken = await getAccessToken();

    const body = {
      dateRanges: [
        {
          startDate: period.start,
          endDate: period.end,
        },
      ],
      metrics: [
        { name: 'sessions' },
        { name: 'activeUsers' },
        { name: 'bounceRate' },
        { name: 'averageSessionDuration' },
        { name: 'conversions' },
        { name: 'totalRevenue' },
      ],
      dimensions: [{ name: 'date' }],
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${await response.text()}`);
    }

    const data = await response.json();

    // Parse resposta
    if (!data.rows || data.rows.length === 0) {
      console.warn('⚠️  GA4 retornou dados vazios');
      return {
        status: 'PARTIAL',
        error: 'Sem dados no período',
        sessions: 0,
        users: 0,
        bounce_rate: 0,
        avg_session_duration: 0,
        conversions: 0,
        total_revenue: 0,
        conversion_rate: 0,
      };
    }

    // Agregar métricas de todos os dias
    let totalSessions = 0;
    let totalUsers = 0;
    let totalBounceRate = 0;
    let totalAvgSessionDuration = 0;
    let totalConversions = 0;
    let totalRevenue = 0;

    data.rows.forEach((row: any) => {
      const values = row.metricValues;
      totalSessions += parseInt(values[0]?.value || 0);
      totalUsers += parseInt(values[1]?.value || 0);
      totalBounceRate += parseFloat(values[2]?.value || 0);
      totalAvgSessionDuration += parseFloat(values[3]?.value || 0);
      totalConversions += parseInt(values[4]?.value || 0);
      totalRevenue += parseFloat(values[5]?.value || 0);
    });

    const avgBounceRate = totalBounceRate / data.rows.length;
    const avgSessionDuration = totalAvgSessionDuration / data.rows.length;
    const conversionRate = totalSessions > 0 ? (totalConversions / totalSessions) * 100 : 0;

    const result: GA4Data = {
      status: 'OK',
      sessions: totalSessions,
      users: totalUsers,
      bounce_rate: Math.round(avgBounceRate * 100) / 100,
      avg_session_duration: Math.round(avgSessionDuration * 100) / 100,
      conversions: totalConversions,
      total_revenue: Math.round(totalRevenue * 100) / 100,
      conversion_rate: Math.round(conversionRate * 100) / 100,
      last_updated: new Date().toISOString(),
    };

    console.log(`  ✅ GA4 (${period.start} a ${period.end})`);
    console.log(
      `     Sessões: ${result.sessions} | ` +
        `Usuários: ${result.users} | ` +
        `Conversões: ${result.conversions} | ` +
        `Receita: R$ ${result.total_revenue.toFixed(2)}`
    );

    return result;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';

    console.error(`❌ Erro ao buscar GA4: ${errorMessage}`);

    return {
      status: 'ERROR',
      error: `Falha ao buscar GA4: ${errorMessage}`,
      sessions: 0,
      users: 0,
      bounce_rate: 0,
      avg_session_duration: 0,
      conversions: 0,
      total_revenue: 0,
      conversion_rate: 0,
    };
  }
}

/**
 * Puxa relatório detalhado de GA4
 */
export async function fetchGA4Report(
  _credentials: Credentials,
  _dimensions: string[],
  _metrics: string[]
): Promise<any> {
  // Será implementado em Fase 2
  return {};
}
