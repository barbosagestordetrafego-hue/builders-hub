import { metaConfig, normalizeAdAccountId } from '../config.mjs';
import { requireMetaToken } from '../auth/meta.mjs';

function apiError(status, body) {
  return new Error(`Meta Marketing API: ${body?.error?.message || body?.error?.error_user_msg || `HTTP ${status}`}`);
}

export class MetaAdsClient {
  async request(path, { method = 'GET', params = {}, body = {} } = {}) {
    const config = requireMetaToken();
    const url = new URL(`https://graph.facebook.com/${config.apiVersion}/${path.replace(/^\//, '')}`);
    const query = { ...(method === 'GET' ? params : {}), access_token: config.accessToken };
    for (const [key, val] of Object.entries(query)) {
      if (val !== undefined && val !== null) url.searchParams.set(key, typeof val === 'object' ? JSON.stringify(val) : String(val));
    }
    const response = await fetch(url, {
      method,
      headers: { 'content-type': 'application/json' },
      ...(method === 'GET' ? {} : { body: JSON.stringify({ ...body, access_token: config.accessToken }) }),
    });
    const parsed = await response.json().catch(() => ({}));
    if (!response.ok || parsed.error) throw apiError(response.status, parsed);
    return parsed;
  }

  async paginate(path, options = {}) {
    const rows = [];
    let nextPath = path;
    let params = options.params || {};
    while (nextPath) {
      const page = await this.request(nextPath, { ...options, params });
      rows.push(...(page.data || []));
      const next = page.paging?.next;
      if (!next) break;
      const url = new URL(next);
      nextPath = `${url.pathname.replace(/^\/v[^/]+\//, '')}`;
      params = Object.fromEntries(url.searchParams.entries());
    }
    return rows;
  }

  adAccountId(id) {
    return normalizeAdAccountId(id || metaConfig().adAccountId);
  }
}
