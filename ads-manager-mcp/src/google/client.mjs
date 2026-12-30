import { googleAccessToken } from '../auth/google.mjs';
import { googleConfig, normalizeCustomerId } from '../config.mjs';

function apiError(status, body) {
  const message = body?.error?.message || body?.message || `HTTP ${status}`;
  return new Error(`Google Ads API: ${message}`);
}

export class GoogleAdsClient {
  constructor() {
    this.config = googleConfig();
  }

  async request(path, { method = 'GET', body } = {}) {
    if (!this.config.developerToken) throw new Error('Google Ads não configurado: Developer Token ausente no Chaves do macOS ou em GOOGLE_ADS_DEVELOPER_TOKEN.');
    const token = await googleAccessToken();
    const response = await fetch(`https://googleads.googleapis.com/${this.config.apiVersion}/${path}`, {
      method,
      headers: {
        authorization: `Bearer ${token}`,
        'content-type': 'application/json',
        'developer-token': this.config.developerToken,
        ...(this.config.loginCustomerId ? { 'login-customer-id': this.config.loginCustomerId } : {}),
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    const parsed = await response.json().catch(() => ({}));
    if (!response.ok) throw apiError(response.status, parsed);
    return parsed;
  }

  async search(customerId, query) {
    const id = normalizeCustomerId(customerId);
    const rows = [];
    let pageToken;
    do {
      const body = await this.request(`customers/${id}/googleAds:search`, {
        method: 'POST',
        body: { query, ...(pageToken ? { pageToken } : {}) },
      });
      rows.push(...(body.results || []));
      pageToken = body.nextPageToken;
    } while (pageToken);
    return rows;
  }

  async mutate(customerId, resource, operations, { validateOnly = true } = {}) {
    const id = normalizeCustomerId(customerId);
    return this.request(`customers/${id}/${resource}:mutate`, {
      method: 'POST',
      body: { operations, validateOnly },
    });
  }

  async listAccessibleCustomers() {
    return this.request('customers:listAccessibleCustomers');
  }

  async account(customerId) {
    return (await this.search(customerId, `
      SELECT customer.id, customer.descriptive_name, customer.manager, customer.status,
             customer.currency_code, customer.time_zone, customer.auto_tagging_enabled
      FROM customer
    `))[0]?.customer || null;
  }

  async listCustomerAccounts(customerId) {
    const accessibleBody = await this.listAccessibleCustomers();
    const accessibleIds = (accessibleBody.resourceNames || []).map((name) => name.split('/').pop());
    const root = customerId || this.config.loginCustomerId;
    const result = new Map();
    const visitedManagers = new Set();

    const addAccount = (account, managerCustomerId = null) => {
      if (!account?.id) return;
      const id = String(account.id);
      const current = result.get(id) || {};
      result.set(id, {
        customerId: id,
        name: account.descriptiveName || account.name || current.name || `Customer ${id}`,
        managerCustomerId: managerCustomerId || current.managerCustomerId || null,
        manager: Boolean(account.manager),
        status: account.status || current.status || 'UNKNOWN',
        currency: account.currencyCode || current.currency || null,
        timezone: account.timeZone || current.timezone || null,
        accessible: Boolean(managerCustomerId) || current.accessible || accessibleIds.includes(id),
      });
    };

    for (const id of accessibleIds) {
      try { addAccount(await this.account(id)); } catch { /* A conta pode exigir a MCC como login customer. */ }
    }

    const walk = async (managerId, depth = 0) => {
      if (!managerId || depth > 8 || visitedManagers.has(managerId)) return;
      visitedManagers.add(managerId);
      let rows;
      try {
        rows = await this.search(managerId, `
          SELECT customer_client.client_customer, customer_client.id,
                 customer_client.descriptive_name, customer_client.manager,
                 customer_client.status, customer_client.currency_code,
                 customer_client.time_zone, customer_client.level
          FROM customer_client
          WHERE customer_client.level <= 1
        `);
      } catch {
        return;
      }
      for (const row of rows) {
        const client = row.customerClient;
        addAccount(client, managerId);
        if (client?.manager) await walk(client.id, depth + 1);
      }
    };

    await walk(root);
    if (!result.size) for (const id of accessibleIds) addAccount(await this.account(id));
    return [...result.values()].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
  }
}

export function campaignQuery({ campaignId, status } = {}) {
  const filters = [
    campaignId ? `campaign.id = ${Number(campaignId)}` : '',
    status ? `campaign.status = '${status}'` : '',
  ].filter(Boolean);
  return `
    SELECT campaign.id, campaign.name, campaign.resource_name, campaign.status,
           campaign.advertising_channel_type, campaign.advertising_channel_sub_type,
           campaign.bidding_strategy_type, campaign.campaign_budget,
           ${filters.length ? 'campaign.start_date, campaign.end_date,' : ''}
           metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions,
           metrics.ctr, metrics.average_cpc
    FROM campaign
    ${filters.length ? `WHERE ${filters.join(' AND ')}` : ''}
  `;
}
