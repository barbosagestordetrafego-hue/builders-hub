import fs from 'node:fs/promises';
import { googleConfig } from '../config.mjs';

let cachedToken;

async function credentials() {
  const config = googleConfig();
  if (!config.credentials) {
    throw new Error('Google Ads não configurado: defina GOOGLE_APPLICATION_CREDENTIALS ou mantenha o arquivo OAuth autorizado existente.');
  }
  try {
    const raw = config.credentials.trim().startsWith('{')
      ? config.credentials
      : await fs.readFile(config.credentials, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed.installed || parsed.web || parsed;
  } catch (error) {
    throw new Error(`Não foi possível ler as credenciais OAuth do Google Ads: ${error.message}`);
  }
}

export async function googleAccessToken() {
  const now = Date.now();
  if (cachedToken && cachedToken.expiresAt > now + 60_000) return cachedToken.accessToken;

  const config = googleConfig();
  const client = await credentials();
  if (!client.client_id || !client.client_secret || !client.refresh_token) {
    throw new Error('Credencial OAuth Google Ads incompleta: client_id, client_secret e refresh_token são necessários.');
  }
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: client.client_id,
      client_secret: client.client_secret,
      refresh_token: client.refresh_token,
      grant_type: 'refresh_token',
    }),
  });
  const body = await response.json();
  if (!response.ok || !body.access_token) {
    throw new Error(`OAuth Google Ads falhou (${response.status}). Verifique a autorização OAuth existente.`);
  }
  cachedToken = { accessToken: body.access_token, expiresAt: now + Number(body.expires_in || 3600) * 1000 };
  return cachedToken.accessToken;
}

export function clearGoogleTokenCache() {
  cachedToken = undefined;
}
