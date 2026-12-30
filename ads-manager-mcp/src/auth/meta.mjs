import { metaConfig } from '../config.mjs';

export function requireMetaToken() {
  const config = metaConfig();
  if (!config.accessToken) {
    throw new Error('Meta Ads ainda não configurado: falta META_ACCESS_TOKEN. Para uso contínuo, forneça um System User token com ads_read, ads_management e business_management.');
  }
  return config;
}
