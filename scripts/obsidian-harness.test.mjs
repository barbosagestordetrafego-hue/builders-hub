import assert from 'node:assert/strict';
import {
  buildKnowledgePack,
  normalizeDecision,
  rankProducts,
  routeTask,
  routeTaskWithProvider,
  syncHealth,
} from './obsidian-harness.mjs';
import { createProviderAdapter, normalizeBudgetSnapshot } from './agent-harness-provider-adapter.mjs';

const simple = routeTask('corrija um typo no título');
assert.equal(simple.complexity, 0);
assert.deepEqual(simple.strategy.roles, []);
assert.equal(simple.strategy.concurrency, 1);
assert.equal(simple.strategy.automaticXhigh, false);
assert.deepEqual(simple.strategy.limits, { maxImplementationRetries: 2, maxReviewCycles: 2, maxQaCycles: 2 });

const traffic = routeTask('audite a fila do Growth Pack Control Room');
assert.ok(traffic.strategy.roles.includes('traffic-decision-agent'));
assert.ok(traffic.strategy.roles.includes('knowledge-curator'));
assert.equal(traffic.writePolicy, 'read-only');
assert.equal(traffic.strategy.hardMaxConcurrency, 2);
assert.equal(routeTask('publicar a campanha aprovada').writePolicy, 'human-approved');

const product = routeTask('transforme padrões do Obsidian em produto vendável');
assert.ok(product.strategy.roles.includes('product-strategist'));
assert.ok(product.strategy.roles.includes('privacy-productization'));
assert.equal(product.discovery.shared, true);

const crmScreen = routeTask('crie uma nova tela visual do CRM');
assert.ok(crmScreen.strategy.roles.includes('ui-ux'));
assert.ok(crmScreen.strategy.roles.includes('developer'));

const backendBug = routeTask('corrija um bug complexo no backend');
assert.equal(backendBug.complexity, 3);
assert.ok(backendBug.strategy.roles.includes('backend'));
assert.ok(backendBug.strategy.roles.includes('reviewer'));

const securityAudit = routeTask('audite a segurança da autenticação');
assert.equal(securityAudit.complexity, 4);
assert.ok(securityAudit.strategy.roles.includes('security'));
assert.ok(securityAudit.qualityGates.includes('security-review'));

const sync = routeTask('corrija o sincronizador automático do Obsidian');
assert.equal(sync.complexity, 2);
assert.ok(sync.domains.includes('integrations'));
assert.ok(sync.strategy.roles.includes('integrations'));
assert.ok(sync.strategy.roles.includes('qa'));
assert.ok(sync.qualityGates.includes('sync-health'));
assert.equal(sync.strategy.concurrency, 1);
assert.equal(sync.strategy.automaticXhigh, false);
assert.ok(sync.discovery.shared);
assert.ok(sync.states.includes('BLOCKED'));

const models = [
  { id: 'fast-model', capabilities: ['fast-general'] },
  { id: 'code-model', capabilities: ['agentic-code'] },
  { id: 'reasoning-model', capabilities: ['reasoning', 'long-horizon'] },
];
const green = routeTask('implemente uma tela frontend', {
  budget: { windows: { session: { usedPercent: 10 }, weekly: { usedPercent: 20 }, monthly: { usedPercent: 20 } } },
  models,
});
assert.equal(green.budget.mode, 'green');
assert.equal(green.strategy.concurrency, 2);
assert.ok(green.strategy.agents.some((agent) => agent.model === 'code-model'));

const yellow = routeTask('implemente uma API backend', {
  budget: { mode: 'yellow' },
  models,
});
assert.equal(yellow.strategy.concurrency, 1);

const red = routeTask('migração estrutural de banco em produção crítica', {
  budget: { mode: 'red' },
  models,
});
assert.equal(red.status, 'DEFERRED_EXPENSIVE_TASK');
assert.equal(red.budget.broadWorkflowBlocked, true);
assert.ok(red.domains.includes('database'));
assert.ok(red.strategy.roles.includes('database'));
assert.ok(red.strategy.roles.includes('security'));
assert.equal(routeTask('implemente frontend', { models: [{ id: 'cheap', capabilities: ['fast-general'] }] }).strategy.agents.find((agent) => agent.role === 'developer').model, null);

const adapter = createProviderAdapter({ id: 'test-provider', models, usage: { mode: 'green' } });
const routed = await routeTaskWithProvider('revise a arquitetura do backend', { adapter });
assert.equal(routed.provider, 'test-provider');
assert.equal(routed.budget.mode, 'green');
assert.ok(routed.strategy.agents.some((agent) => agent.model === 'reasoning-model'));
assert.equal(normalizeBudgetSnapshot({ windows: {} }).mode, 'unknown');

const staleAdapter = createProviderAdapter({
  id: 'stale-provider',
  getUsage: (() => {
    let calls = 0;
    return async () => {
      calls += 1;
      if (calls > 1) throw new Error('timeout');
      return { mode: 'green' };
    };
  })(),
});
assert.equal((await staleAdapter.getUsage()).mode, 'green');
assert.equal((await staleAdapter.getUsage()).stale, true);
const malformedAdapter = createProviderAdapter({ id: 'malformed', listModels: async () => ({ nope: true }) });
assert.deepEqual(await malformedAdapter.listModels(), []);

const pack = buildKnowledgePack();
assert.equal(pack.privacyClass, 'generalized');
assert.ok(pack.sourceRefs.length > 0);
assert.ok(pack.sourceRefs.every((file) => !file.includes('_arquivo')));
assert.ok(!pack.scope.includes('client-kbs'));

const missing = normalizeDecision({ goal: 'qualidade do funil', action: 'otimizar', evidence: [{ metric: 'mql', value: null }] });
assert.equal(missing.constraint, 'sem_dado');
assert.match(missing.action, /^SEM DADO:/);
assert.equal(normalizeDecision({ goal: 'qualidade do funil', constraint: 'qualificacao', action: 'agir', evidence: ['fonte: CRM'] }).action, 'agir');

const ranked = rankProducts();
assert.equal(ranked[0].id, 'traffic-control-room');
assert.ok(ranked.every((product) => product.evidenceRefs.length > 0 && product.total > 0));
assert.deepEqual(rankProducts().map((product) => product.id), ranked.map((product) => product.id));

const health = syncHealth();
assert.equal(typeof health.operationNotPermitted, 'number');
assert.ok(['blocked', 'degraded', 'healthy'].includes(health.status));

console.log('obsidian-harness: ok');
