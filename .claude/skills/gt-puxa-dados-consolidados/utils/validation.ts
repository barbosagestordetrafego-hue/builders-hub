/**
 * Validação de clientes e parâmetros
 */

import * as fs from 'fs';
import * as path from 'path';

// Clients reference (será carregado dinamicamente)
let CLIENTS_REFERENCE: any = null;

/**
 * Carrega clients-reference.json
 */
function loadClientsReference(): any {
  if (CLIENTS_REFERENCE) return CLIENTS_REFERENCE;

  const buildersHubPath = path.join(__dirname, '../../../..');
  const clientsRefPath = path.join(
    buildersHubPath,
    'bases/traffic-data/clients-reference.json'
  );

  try {
    const content = fs.readFileSync(clientsRefPath, 'utf-8');
    CLIENTS_REFERENCE = JSON.parse(content);
    return CLIENTS_REFERENCE;
  } catch (error) {
    console.error('❌ Erro ao carregar clients-reference.json:', error);
    throw new Error('Não foi possível carregar lista de clientes');
  }
}

/**
 * Valida se cliente existe
 */
export async function validateClient(slug: string): Promise<string | null> {
  const reference = loadClientsReference();

  const client = reference.clients?.find((c: any) => c.slug === slug);

  if (!client) {
    console.warn(`⚠️  Cliente não encontrado: ${slug}`);
    return null;
  }

  return client.name;
}

/**
 * Lista todos os clientes
 */
export function listClients(): Array<{ slug: string; name: string; critical: boolean }> {
  const reference = loadClientsReference();
  return reference.clients || [];
}

/**
 * Valida parâmetros de consolidação
 */
export function validateParams(params: any): boolean {
  if (!params.client_slug) {
    console.error('❌ client_slug é obrigatório');
    return false;
  }

  if (params.days && ![15, 30, 90].includes(params.days)) {
    console.error('❌ days deve ser 15, 30 ou 90');
    return false;
  }

  if (params.sources && !Array.isArray(params.sources)) {
    console.error('❌ sources deve ser um array');
    return false;
  }

  if (
    params.format &&
    !['json', 'markdown', 'csv', 'html'].includes(params.format)
  ) {
    console.error('❌ format deve ser json, markdown, csv ou html');
    return false;
  }

  return true;
}

/**
 * Valida credenciais
 */
export function validateCredentials(creds: any): { valid: boolean; missing: string[] } {
  const missing: string[] = [];

  if (!creds.meta?.token) missing.push('META_API_TOKEN');
  if (!creds.google?.windsor_api_key) missing.push('WINDSOR_API_KEY');
  if (!creds.google?.ga4_property_id) missing.push('GA4_PROPERTY_ID');

  return {
    valid: missing.length === 0,
    missing,
  };
}
