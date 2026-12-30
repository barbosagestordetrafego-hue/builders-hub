/**
 * Cliente Google Sheets (Growth Pack)
 *
 * Puxa dados do Growth Pack (planilha de métricas por cliente)
 * Ref: https://developers.google.com/sheets/api
 *
 * Endpoints:
 * - GET /v4/spreadsheets/{spreadsheetId}
 * - GET /v4/spreadsheets/{spreadsheetId}/values/{range}
 */

import type { GrowthPackData, Period, Credentials } from '../types';

/**
 * Puxa dados do Growth Pack (Google Sheets)
 */
export async function fetchGrowthPackData(
  clientSlug: string,
  _period: Period,
  _credentials: Credentials
): Promise<GrowthPackData> {
  if (!_credentials.google?.service_account) {
    console.error('❌ GOOGLE_SERVICE_ACCOUNT não configurado');
    return {
      status: 'ERROR',
      error: 'GOOGLE_SERVICE_ACCOUNT não configurado',
      observations: 'Não foi possível conectar à planilha',
      sync_status: 'no_data',
    };
  }

  try {
    // Growth Pack é uma Google Sheet compartilhada
    // Estrutura padrão: Metricas!A2:H (Data, Impressões, Clicks, Gasto, Conversões, Custo/Conv, ROAS, Status)

    // Nota: Em produção, precisamos:
    // 1. Fazer OAuth com service account
    // 2. Obter access token
    // 3. Chamar Sheets API

    // Por enquanto, validar que o cliente tem uma planilha configurada
    const spreadsheetId = getSpreadsheetIdForClient(clientSlug);

    if (!spreadsheetId) {
      return {
        status: 'PARTIAL',
        observations: 'Planilha Growth Pack não encontrada pra este cliente',
        sync_status: 'no_data',
      };
    }

    console.log(`  🔄 Lendo Growth Pack do Google Sheets`);

    // Fetch do Google Sheets API v4
    const range = 'Metricas!A2:H';
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}`;

    // Nota: Autenticação com service account é necessária
    // Em produção usar: new GoogleAuth({ keyFile: serviceAccountPath })
    const response = await fetch(url, {
      headers: {
        // Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      console.warn(`⚠️  Erro ao ler planilha: HTTP ${response.status}`);
      return {
        status: 'PARTIAL',
        observations: 'Planilha não acessível no momento',
        sync_status: 'out_of_sync',
      };
    }

    const data = await response.json();

    // Validar sincronização
    const lastRow = data.values?.[data.values.length - 1];
    const syncStatus = lastRow ? determineSyncStatus(lastRow) : 'no_data';

    console.log(`  ✅ Growth Pack lido`);
    console.log(`     Status: ${syncStatus}`);

    return {
      status: 'OK',
      observations: getSyncObservation(syncStatus),
      last_update: new Date().toISOString(),
      sync_status: syncStatus as 'in_sync' | 'out_of_sync' | 'no_data',
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';

    console.error(`❌ Erro ao buscar Growth Pack: ${errorMessage}`);

    return {
      status: 'ERROR',
      error: `Falha ao buscar Growth Pack: ${errorMessage}`,
      observations: 'Não foi possível conectar à planilha',
      sync_status: 'no_data',
    };
  }
}

/**
 * Determina se dados estão sincronizados
 */
function determineSyncStatus(lastRow: any[]): 'in_sync' | 'out_of_sync' | 'no_data' {
  if (!lastRow || lastRow.length === 0) return 'no_data';

  const lastDate = lastRow[0];
  const daysSinceUpdate = calculateDaysSinceDate(lastDate);

  if (daysSinceUpdate <= 1) return 'in_sync';
  if (daysSinceUpdate <= 3) return 'out_of_sync';
  return 'no_data';
}

/**
 * Calcula dias desde uma data
 */
function calculateDaysSinceDate(dateString: string): number {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  } catch {
    return 999;
  }
}

/**
 * Retorna observação baseada em sync status
 */
function getSyncObservation(status: 'in_sync' | 'out_of_sync' | 'no_data'): string {
  switch (status) {
    case 'in_sync':
      return 'Dados sincronizados corretamente com APIs';
    case 'out_of_sync':
      return '⚠️ Dados desatualizados. Última atualização: há 2+ dias';
    default:
      return 'Nenhum dado encontrado na planilha';
  }
}

/**
 * Obtém spreadsheet ID do cliente
 * Em produção, vem de uma config ou banco de dados
 */
function getSpreadsheetIdForClient(_clientSlug: string): string | null {
  // Mapa de clientes -> spreadsheet IDs (seria armazenado em DB)
  // Será preenchido em produção via config file ou variáveis de ambiente
  const spreadsheetMap: Record<string, string> = {
    // 'pincel-atomico': '1abc123...',
    // 'galli': '2def456...',
    // '2mg': '3ghi789...',
  };

  return spreadsheetMap[_clientSlug] || null;
}

/**
 * Valida sincronização entre Growth Pack e APIs
 */
export async function validateGrowthPackSync(
  _clientSlug: string,
  metaSpend: number,
  googleSpend: number,
  sheetSpend: number
): Promise<{ in_sync: boolean; discrepancy: number }> {
  const totalAPISpend = metaSpend + googleSpend;
  const discrepancy = totalAPISpend > 0 ? Math.abs(totalAPISpend - sheetSpend) / totalAPISpend : 0;

  return {
    in_sync: discrepancy < 0.1, // 10% de tolerância
    discrepancy: Math.round(discrepancy * 10000) / 100,
  };
}

/**
 * Lê intervalo específico do Google Sheets
 */
export async function readGoogleSheetRange(
  _credentials: Credentials,
  spreadsheetId: string,
  range: string
): Promise<any[][]> {
  try {
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}`;
    const response = await fetch(url);

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    return data.values || [];
  } catch (error) {
    console.error('Erro ao ler Google Sheets:', error);
    return [];
  }
}

/**
 * Escreve dados no Google Sheets (Fase 3 - Automação)
 */
export async function writeGoogleSheetData(
  _credentials: Credentials,
  _spreadsheetId: string,
  _range: string,
  _values: any[][]
): Promise<boolean> {
  // Será implementado em Fase 3 (automação)
  return false;
}
