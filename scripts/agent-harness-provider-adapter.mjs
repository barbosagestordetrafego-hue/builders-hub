const MODES = new Set(['green', 'yellow', 'red', 'unknown']);

function readJsonEnv(name, fallback) {
  if (!process.env[name]) return fallback;
  try {
    return JSON.parse(process.env[name]);
  } catch {
    return fallback;
  }
}

export function normalizeModelDescriptor(model = {}, source = 'provider') {
  return {
    id: String(model.id || model.modelId || '').trim(),
    name: String(model.name || model.id || model.modelId || '').trim(),
    capabilities: Array.isArray(model.capabilities) ? [...new Set(model.capabilities.map(String))] : [],
    supportsThinking: Boolean(model.supportsThinking),
    available: model.available !== false,
    source,
  };
}

export function deriveBudgetMode(windows = {}) {
  const session = Number(windows.session?.usedPercent);
  const longWindow = Math.max(
    Number(windows.weekly?.usedPercent),
    Number(windows.monthly?.usedPercent),
  );
  if ([session, longWindow].some(Number.isNaN)) return 'unknown';
  if (session >= 80 || longWindow >= 80) return 'red';
  if (session >= 60 || longWindow >= 70) return 'yellow';
  return 'green';
}

export function normalizeBudgetSnapshot(snapshot = {}) {
  const windows = {
    session: { ...(snapshot.windows?.session || {}) },
    weekly: { ...(snapshot.windows?.weekly || {}) },
    monthly: { ...(snapshot.windows?.monthly || {}) },
  };
  const mode = MODES.has(snapshot.mode) ? snapshot.mode : deriveBudgetMode(windows);
  return {
    mode,
    provider: snapshot.provider || 'unknown',
    plan: snapshot.plan || 'unknown',
    windows,
    stale: Boolean(snapshot.stale),
    reason: snapshot.reason || (mode === 'unknown' ? 'telemetria indisponível' : null),
  };
}

export function resolveCapability(capability, models = []) {
  const available = models
    .map((model) => normalizeModelDescriptor(model))
    .filter((model) => model.id && model.available);
  const match = available.find((model) => model.capabilities.includes(capability));
  if (match) {
    return { modelId: match.id, reason: `modelo disponível para ${capability}`, fallback: false };
  }
  return {
    modelId: null,
    reason: `nenhum modelo disponível para ${capability}`,
    fallback: true,
    unavailable: true,
  };
}

export function createProviderAdapter(options = {}) {
  const id = options.id || process.env.AGENT_HARNESS_PROVIDER || 'configured';
  const configuredModels = (options.models || readJsonEnv('AGENT_HARNESS_MODELS_JSON', [])).map((model) => normalizeModelDescriptor(model, id));
  const configuredUsage = options.usage ?? readJsonEnv('AGENT_HARNESS_USAGE_JSON', undefined);
  let lastUsage = null;

  return {
    id,
    async detect() {
      return options.detect ? options.detect() : { available: true, source: 'configuration' };
    },
    async listModels() {
      try {
        const models = options.listModels ? await options.listModels() : configuredModels;
        return (Array.isArray(models) ? models : []).map((model) => normalizeModelDescriptor(model, id));
      } catch {
        return [];
      }
    },
    async getUsage() {
      try {
        const usage = options.getUsage ? await options.getUsage() : configuredUsage;
        lastUsage = normalizeBudgetSnapshot({ ...usage, provider: usage?.provider || id });
        return lastUsage;
      } catch {
        return lastUsage
          ? { ...lastUsage, stale: true, reason: 'telemetria falhou; último snapshot preservado' }
          : normalizeBudgetSnapshot({ provider: id, reason: 'telemetria indisponível' });
      }
    },
    async resolveCapability(capability) {
      return resolveCapability(capability, await this.listModels());
    },
    async health() {
      try {
        return { ...(await this.detect()), provider: id };
      } catch (error) {
        return { available: false, provider: id, reason: error.message };
      }
    },
  };
}
