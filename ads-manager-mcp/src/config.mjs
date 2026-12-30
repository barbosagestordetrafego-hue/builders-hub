import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import 'dotenv/config';

const EXISTING_GOOGLE_CREDENTIALS =
  '/Users/vitorbarbosa/Documents/Codex/2026-08-24/referenced-chatgpt-conversation-this-is-an/work/secrets/google-ads-authorized-user.json';

function keychain(serviceName) {
  if (process.platform !== 'darwin') return '';
  try {
    return execFileSync('/usr/bin/security', ['find-generic-password', '-a', process.env.USER || '', '-s', serviceName, '-w'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return '';
  }
}

function value(name, serviceName) {
  return process.env[name] || (serviceName ? keychain(serviceName) : '') || '';
}

export function googleConfig() {
  const credentials = value('GOOGLE_APPLICATION_CREDENTIALS', 'codex-google-application-credentials')
    || process.env.ADS_MANAGER_GOOGLE_CREDENTIALS_FILE
    || (fs.existsSync(EXISTING_GOOGLE_CREDENTIALS) ? EXISTING_GOOGLE_CREDENTIALS : '');

  return {
    apiVersion: process.env.GOOGLE_ADS_API_VERSION || 'v25',
    credentials,
    developerToken: value('GOOGLE_ADS_DEVELOPER_TOKEN', 'codex-google-ads-developer-token'),
    loginCustomerId: (value('GOOGLE_ADS_LOGIN_CUSTOMER_ID', 'codex-google-ads-login-customer-id') || '4978519598').replace(/-/g, ''),
    projectId: value('GOOGLE_PROJECT_ID', 'codex-google-project-id') || value('GOOGLE_CLOUD_PROJECT', 'codex-google-project-id'),
  };
}

export function metaConfig() {
  return {
    apiVersion: process.env.META_GRAPH_API_VERSION || 'v23.0',
    accessToken: value('META_ACCESS_TOKEN', 'codex-meta-access-token'),
    businessId: process.env.META_BUSINESS_ID || '',
    adAccountId: process.env.META_AD_ACCOUNT_ID || '',
  };
}

export function normalizeCustomerId(customerId) {
  const normalized = String(customerId || '').replace(/[^0-9]/g, '');
  if (!/^\d{6,20}$/.test(normalized)) throw new Error('Customer ID inválido. Informe apenas o ID Google Ads, com ou sem hífens.');
  return normalized;
}

export function normalizeAdAccountId(adAccountId) {
  const raw = String(adAccountId || '').replace(/^act_/, '').replace(/[^0-9]/g, '');
  if (!/^\d{6,20}$/.test(raw)) throw new Error('Ad Account ID inválido. Informe o ID Meta com ou sem o prefixo act_.');
  return `act_${raw}`;
}

export function projectRoot() {
  return path.resolve(new URL('..', import.meta.url).pathname, '..');
}
