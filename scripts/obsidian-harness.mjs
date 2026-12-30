#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  createProviderAdapter,
  normalizeBudgetSnapshot,
  resolveCapability,
} from './agent-harness-provider-adapter.mjs';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HARD_MAX_CONCURRENCY = 2;
const ROUTE_LIMITS = Object.freeze({
  maxImplementationRetries: 2,
  maxReviewCycles: 2,
  maxQaCycles: 2,
});

export const MODEL_ROUTES = Object.freeze({
  explorer: { capability: 'fast-general', effort: 'medium' },
  planner: { capability: 'long-horizon', effort: 'high' },
  architect: { capability: 'long-horizon', effort: 'high' },
  developer: { capability: 'agentic-code', effort: 'medium' },
  reviewer: { capability: 'reasoning', effort: 'high' },
  security: { capability: 'reasoning', effort: 'high' },
  qa: { capability: 'fast-general', effort: 'medium' },
  'ui-ux': { capability: 'ui-code', effort: 'medium' },
  frontend: { capability: 'agentic-code', effort: 'medium' },
  backend: { capability: 'agentic-code', effort: 'medium' },
  database: { capability: 'reasoning', effort: 'medium' },
  integrations: { capability: 'agentic-code', effort: 'medium' },
  'crm-domain': { capability: 'long-horizon', effort: 'medium' },
  infrastructure: { capability: 'agentic-code', effort: 'high' },
  'knowledge-curator': { capability: 'fast-general', effort: 'medium' },
  'traffic-decision-agent': { capability: 'reasoning', effort: 'medium' },
  'product-strategist': { capability: 'long-horizon', effort: 'medium' },
  'privacy-productization': { capability: 'reasoning', effort: 'high' },
});

const PIPELINE_BY_COMPLEXITY = {
  0: [],
  1: ['explorer', 'developer', 'qa'],
  2: ['explorer', 'planner', 'developer', 'reviewer', 'qa'],
  3: ['explorer', 'planner', 'developer', 'reviewer', 'security', 'qa'],
  4: ['explorer', 'planner', 'architect', 'developer', 'reviewer', 'security', 'qa'],
};

const DOMAIN_SPECIALISTS = {
  frontend: ['frontend'],
  'ui-ux': ['ui-ux'],
  backend: ['backend'],
  database: ['database'],
  integrations: ['integrations'],
  'crm-domain': ['crm-domain'],
  security: ['security'],
  qa: ['qa'],
  infrastructure: ['infrastructure'],
  architecture: ['architect'],
  traffic: ['knowledge-curator', 'traffic-decision-agent'],
  product: ['knowledge-curator', 'product-strategist', 'privacy-productization'],
  privacy: ['privacy-productization'],
  knowledge: ['knowledge-curator'],
};

const CURATED_SOURCES = [
  { path: 'HOME.md', label: 'home' },
  { path: 'bases/produtos-v4', label: 'produtos-v4' },
  { path: 'bases/cerebro-insights', label: 'cerebro-insights' },
  { path: 'obsidian-vault/project-learnings', label: 'project-learnings' },
  { path: 'bases/cerebro-pessoal/subido-account-auditor', label: 'traffic-framework' },
  { path: 'bases/cerebro-pessoal/Cerebro VITOR/03 - Marketing & Estratégia', label: 'marketing' },
  { path: 'bases/cerebro-pessoal/Cerebro VITOR/04 - Conhecimento', label: 'knowledge' },
];

const PRIVATE_SOURCES = [
  { path: 'squads', label: 'client-kbs' },
  { path: 'obsidian-vault/clients', label: 'client-summaries' },
  { path: 'obsidian-vault/conversas', label: 'conversation-decisions' },
  { path: 'bases/cerebro-pessoal/Cerebro VITOR/01 - Projetos', label: 'project-notes' },
];

const PRODUCT_CANDIDATES = [
  {
    id: 'traffic-control-room',
    name: 'Traffic Control Room',
    positioning: 'Fila de decisões para gestores de tráfego, não mais um dashboard.',
    evidenceRefs: [
      'obsidian-vault/conversas/2026-09-17-looply-growth-pack-control-room.md',
      'obsidian-vault/conversas/2026-09-16-orquestracao-luplay-traffic-hub.md',
      'bases/produtos-v4/growth-pack.md',
    ],
    scores: { evidence: 5, pain: 5, repeatability: 5, timeToValue: 4, differentiation: 4, privacy: 4, effort: 3, revenue: 4 },
  },
  {
    id: 'tracking-revenue-integrity',
    name: 'Tracking & Revenue Integrity',
    positioning: 'Auditoria de CRM, UTMs, n8n, MQL/SQL e receita antes de otimizar mídia.',
    evidenceRefs: [
      'bases/cerebro-pessoal/Cerebro VITOR/03 - Marketing & Estratégia/AGENTES-TRAFEGO-PAGO-INDEX.md',
      'bases/cerebro-pessoal/Cerebro VITOR/03 - Marketing & Estratégia/GTM - Tracking Completo de Site.md',
      'bases/cerebro-pessoal/Cerebro VITOR/03 - Marketing & Estratégia/N8N - Setup Completo Funil Centro-Sul.md',
    ],
    scores: { evidence: 4, pain: 5, repeatability: 5, timeToValue: 3, differentiation: 4, privacy: 3, effort: 2, revenue: 4 },
  },
  {
    id: 'revenue-retention-personal',
    name: 'Revenue Retention OS',
    positioning: 'Fila de renovações, churn e recuperação de receita para personal trainers em crescimento.',
    evidenceRefs: ['obsidian-vault/conversas/2026-09-13-sistema-receita-retencao-personal.md'],
    scores: { evidence: 3, pain: 4, repeatability: 3, timeToValue: 3, differentiation: 4, privacy: 4, effort: 3, revenue: 4 },
  },
  {
    id: 'project-context-os',
    name: 'Project Context OS',
    positioning: 'Ingestão autorizada, resumo persistido e agente passivo para contexto de projeto.',
    evidenceRefs: ['obsidian-vault/conversas/2026-09-17-bot-whatsapp-contexto-projeto.md'],
    scores: { evidence: 4, pain: 4, repeatability: 4, timeToValue: 2, differentiation: 4, privacy: 1, effort: 1, revenue: 3 },
  },
  {
    id: 'campaign-preflight',
    name: 'Campaign Preflight',
    positioning: 'ICP, validação de campanha, copy e tracking antes de publicar mídia.',
    evidenceRefs: [
      'bases/cerebro-pessoal/Cerebro VITOR/03 - Marketing & Estratégia/AGENTES-TRAFEGO-PAGO-INDEX.md',
      'bases/cerebro-pessoal/subido-account-auditor/SKILL.md',
      'bases/produtos-v4/landing-page.md',
    ],
    scores: { evidence: 5, pain: 4, repeatability: 4, timeToValue: 5, differentiation: 3, privacy: 4, effort: 4, revenue: 3 },
  },
];

const ROUTES = [
  {
    domain: 'security',
    patterns: /auth|autoriz|secret|token|pii|dado sens[ií]vel|upload|seguran[cç]a|security|permiss[aã]o/i,
    roles: ['security'],
  },
  {
    domain: 'database',
    patterns: /banco|database|schema|migra[cç][aã]o|migration|sql|index|tenant|rls/i,
    roles: ['database'],
  },
  {
    domain: 'infrastructure',
    patterns: /infra|deploy|ci\/cd|docker|fila|queue|worker|launchagent/i,
    roles: ['infrastructure'],
  },
  {
    domain: 'crm-domain',
    patterns: /crm|pipeline|stage|lead|contato|follow.?up|inbox|vendas|neg[oó]cio|respons[aá]vel/i,
    roles: ['crm-domain'],
  },
  {
    domain: 'ui-ux',
    patterns: /ui.?ux|visual|layout|spacing|espa[cç]amento|design|responsiv|acessibilidade/i,
    roles: ['ui-ux'],
  },
  {
    domain: 'frontend',
    patterns: /frontend|front-end|interface|tela|componente|react|next|formul[aá]rio/i,
    roles: ['frontend'],
  },
  {
    domain: 'backend',
    patterns: /backend|back-end|api|endpoint|servi[cç]o|server|webhook/i,
    roles: ['backend'],
  },
  {
    domain: 'architecture',
    patterns: /arquitet|architecture|estrutura|harness|orquestra[cç][aã]o|agentes/i,
    roles: ['architect'],
  },
  {
    domain: 'integrations',
    patterns: /sincron|sync|launchagent|permiss[aã]o|captura autom[aá]tica|obsidian.*erro|erro.*obsidian/i,
    roles: ['knowledge-curator', 'integrations', 'qa'],
  },
  {
    domain: 'qa',
    patterns: /validar|valida[cç][aã]o|teste|health|sa[uú]de|regress[aã]o/i,
    roles: ['qa'],
  },
  {
    domain: 'traffic',
    patterns: /tráfego|trafego|ads|campanha|control room|growth pack|meta|google ads|cpl|roas|mql|sql|funil|criativo/i,
    roles: ['knowledge-curator', 'traffic-decision-agent'],
  },
  {
    domain: 'product',
    patterns: /produto|product|saas|mvp|oferta|monetiza|mercado|vender|assinatura|pricing/i,
    roles: ['knowledge-curator', 'product-strategist', 'privacy-productization'],
  },
  {
    domain: 'privacy',
    patterns: /privad|anonim|cliente|comercial|publicar|produto vendável|produto vendavel|dados pessoais/i,
    roles: ['privacy-productization'],
  },
  {
    domain: 'knowledge',
    patterns: /obsidian|vault|memória|memoria|contexto|evidência|evidencia|conhecimento/i,
    roles: ['knowledge-curator'],
  },
];

function walkMarkdown(relativePath) {
  const absolutePath = path.join(REPO_ROOT, relativePath);
  if (!fs.existsSync(absolutePath)) return [];
  const stat = fs.statSync(absolutePath);
  if (stat.isFile()) return relativePath.endsWith('.md') ? [relativePath] : [];
  const entries = fs.readdirSync(absolutePath, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  return entries.flatMap((entry) => {
    if (entry.name === '_arquivo' || entry.name === 'node_modules' || entry.name === '.git') return [];
    const child = path.join(relativePath, entry.name);
    return entry.isDirectory() ? walkMarkdown(child) : child.endsWith('.md') ? [child] : [];
  });
}

function headingsFor(files) {
  const headings = [];
  for (const file of files) {
    const content = fs.readFileSync(path.join(REPO_ROOT, file), 'utf8');
    for (const line of content.split('\n')) {
      const match = line.match(/^#{1,2}\s+(.+)$/);
      if (match) headings.push(`${file}: ${match[1].trim()}`);
      if (headings.length >= 120) return headings;
    }
  }
  return [...new Set(headings)];
}

export function buildKnowledgePack({ includePrivate = false } = {}) {
  const sources = includePrivate ? [...CURATED_SOURCES, ...PRIVATE_SOURCES] : CURATED_SOURCES;
  const sourceRefs = sources.flatMap((source) => walkMarkdown(source.path));
  const missing = sources.filter((source) => !fs.existsSync(path.join(REPO_ROOT, source.path))).map((source) => source.path);
  return {
    scope: sources.map((source) => source.label),
    sourceRefs,
    facts: headingsFor(sourceRefs),
    unknowns: missing.length ? [`Fontes ausentes: ${missing.join(', ')}`] : ['GBrain indisponível nesta execução; síntese limitada ao vault local.'],
    privacyClass: includePrivate ? 'private' : 'generalized',
    freshness: new Date().toISOString(),
  };
}

function complexityFor(text) {
  if (/typo|renome|format|texto simples|label/i.test(text)) return 0;
  if (/autentica|auth|autoriza|secret|token|pii|multi.?tenant|migra[cç][aã]o|migration|schema|rls|seguran[cç]a|infra|produ[cç][aã]o cr[ií]tica/i.test(text)) return 4;
  if (/arquitet|integr|criar agentes|harness|migrar|refator|múltiplos arquivos|multi.?arquivo|bug complexo|sistema/i.test(text)) return 3;
  if (/analis|audit|campanha|produto|mvp|tracking|crm|observar|contexto|sincron|sync|launchagent|permiss|api|backend|frontend|database/i.test(text)) return 2;
  return 1;
}

function writePolicyFor(text) {
  return /publicar|alterar campanha|disparar|enviar mensagem|deploy|produção|producao/i.test(text)
    ? 'human-approved'
    : 'read-only';
}

function phasesFor(complexity) {
  if (complexity === 0) return ['CLASSIFIED', 'IMPLEMENTATION', 'QA', 'EVIDENCE'];
  if (complexity === 1) return ['DISCOVERY', 'IMPLEMENTATION', 'QA', 'EVIDENCE'];
  if (complexity === 2) return ['DISCOVERY', 'PLANNING', 'IMPLEMENTATION', 'REVIEW', 'QA', 'EVIDENCE'];
  return ['DISCOVERY', 'PLANNING', 'IMPLEMENTATION', 'REVIEW', 'SECURITY', 'QA', 'EVIDENCE'];
}

function roleOrder(roles) {
  const order = [
    'explorer', 'planner', 'architect', 'ui-ux', 'frontend', 'backend', 'database',
    'integrations', 'crm-domain', 'infrastructure', 'knowledge-curator',
    'traffic-decision-agent', 'product-strategist', 'privacy-productization',
    'developer', 'reviewer', 'security', 'qa',
  ];
  return [...new Set(roles)].sort((a, b) => order.indexOf(a) - order.indexOf(b));
}

function agentsFor(roles, models) {
  return roles.map((role) => {
    const policy = MODEL_ROUTES[role] || MODEL_ROUTES.developer;
    const resolution = resolveCapability(policy.capability, models);
    return {
      role,
      capability: policy.capability,
      model: resolution.modelId,
      reasoningEffort: policy.effort,
      modelFallback: resolution.fallback,
      modelReason: resolution.reason,
    };
  });
}

function budgetFor(snapshot, complexity) {
  const budget = normalizeBudgetSnapshot(snapshot);
  const concurrency = budget.mode === 'green' ? HARD_MAX_CONCURRENCY : 1;
  const deferred = budget.mode === 'red' && complexity >= 3;
  return {
    ...budget,
    maxConcurrency: concurrency,
    hardMaxConcurrency: HARD_MAX_CONCURRENCY,
    broadWorkflowBlocked: budget.mode === 'red',
    status: deferred ? 'DEFERRED_EXPENSIVE_TASK' : 'READY',
  };
}

export function routeTask(description, options = {}) {
  const text = String(description || '').trim();
  const matched = ROUTES.filter((route) => route.patterns.test(text));
  const domains = matched.length ? [...new Set(matched.map((route) => route.domain))] : ['general'];
  const complexity = complexityFor(text);
  const domainRoles = domains.flatMap((domain) => DOMAIN_SPECIALISTS[domain] || []);
  const roles = roleOrder([
    ...(PIPELINE_BY_COMPLEXITY[complexity] || PIPELINE_BY_COMPLEXITY[1]),
    ...matched.flatMap((route) => route.roles),
    ...domainRoles,
  ]);
  const budget = budgetFor(options.budget || {}, complexity);
  const agents = agentsFor(roles, options.models || []);
  const phases = phasesFor(complexity);
  const qualityGates = ['harness-tests', 'evidence'];
  if (domains.includes('integrations')) qualityGates.push('sync-health');
  if (domains.includes('ui-ux') || domains.includes('frontend')) qualityGates.push('visual-validation');
  if (domains.includes('database')) qualityGates.push('database-validation');
  if (domains.includes('security') || complexity >= 3) qualityGates.push('security-review');
  return {
    complexity,
    domains,
    budget,
    provider: options.provider || 'unknown',
    status: budget.status,
    strategy: {
      concurrency: budget.maxConcurrency,
      hardMaxConcurrency: HARD_MAX_CONCURRENCY,
      phases,
      roles,
      agents,
      executionOrder: roles,
      automaticXhigh: false,
      effort: complexity >= 3 ? 'high' : 'medium',
      escalation: {
        allowedEfforts: ['low', 'medium', 'high'],
        automaticXhigh: false,
        triggers: ['arquitetura crítica', 'falha de implementação', 'conflito entre agentes', 'segurança', 'migração'],
        action: 'escalar somente após evidência objetiva e validação',
      },
      limits: ROUTE_LIMITS,
    },
    states: [...phases, 'DONE', 'BLOCKED'],
    writePolicy: writePolicyFor(text),
    discovery: {
      shared: complexity >= 1,
      artifact: complexity >= 1 ? 'DISCOVERY_SUMMARY' : null,
      rescanWholeRepo: false,
      downstreamInstruction: 'reabrir apenas evidências relevantes do DISCOVERY_SUMMARY',
    },
    governance: {
      budgetCeilingRequiredBeforeModelCall: true,
      storyBindingRequiredForImplementation: true,
      intentScanRequiredForAutomation: true,
    },
    qualityGates,
  };
}

export async function routeTaskWithProvider(description, { adapter = createProviderAdapter() } = {}) {
  let budget = {};
  let models = [];
  try {
    [budget, models] = await Promise.all([adapter.getUsage(), adapter.listModels()]);
  } catch {
    budget = { mode: 'unknown', reason: 'adapter indisponível' };
  }
  return routeTask(description, { budget, models, provider: adapter.id });
}

export function syncHealth({ root = REPO_ROOT } = {}) {
  const errorLog = path.join(root, '.obsidian/codex-obsidian-sync.error.log');
  const targetDir = path.join(root, 'obsidian-vault/conversas/codex');
  const queueDir = path.join(process.env.HOME || '/Users/vitorbarbosa', '.codex/obsidian-sync-pending');
  const errors = fs.existsSync(errorLog) ? fs.readFileSync(errorLog, 'utf8') : '';
  const errorLogMtime = fs.existsSync(errorLog) ? fs.statSync(errorLog).mtimeMs : 0;
  const latestNoteMtime = fs.existsSync(targetDir)
    ? fs.readdirSync(targetDir)
      .filter((file) => file.endsWith('.md'))
      .map((file) => fs.statSync(path.join(targetDir, file)).mtimeMs)
      .reduce((latest, mtime) => Math.max(latest, mtime), 0)
    : 0;
  const pending = fs.existsSync(queueDir)
    ? fs.readdirSync(queueDir).filter((file) => file.endsWith('.md'))
    : [];
  const recentPermissionError = errorLogMtime > latestNoteMtime && /Operation not permitted/.test(errors);
  return {
    target: targetDir,
    targetExists: fs.existsSync(targetDir),
    queueDir,
    pendingCount: pending.length,
    operationNotPermitted: (errors.match(/Operation not permitted/g) || []).length,
    lastSyncedAt: latestNoteMtime ? new Date(latestNoteMtime).toISOString() : null,
    recentPermissionError,
    status: pending.length ? 'blocked' : recentPermissionError ? 'degraded' : 'healthy',
  };
}

export function normalizeDecision({ goal, constraint, evidence = [], action, confidence = 'none', reviewAt = null }) {
  const hasEvidence = evidence.some((item) => typeof item === 'string'
    ? item.trim().length > 0
    : item?.value !== null && item?.value !== undefined);
  if (!hasEvidence) {
    return {
      goal,
      constraint: 'sem_dado',
      evidence: evidence.length ? evidence : [{ metric: 'cobertura', value: null, source: 'sistema' }],
      action: 'SEM DADO: obter uma fonte confiável antes de otimizar.',
      confidence: 'none',
      reviewAt,
    };
  }
  return { goal, constraint, evidence, action, confidence, reviewAt };
}

export function rankProducts() {
  return PRODUCT_CANDIDATES
    .map((product) => ({
      ...product,
      total: Object.values(product.scores).reduce((sum, value) => sum + value, 0),
    }))
    .sort((a, b) => b.total - a.total || a.id.localeCompare(b.id));
}

async function main() {
  const [command, ...args] = process.argv.slice(2);
  if (command === 'pack') return console.log(JSON.stringify(buildKnowledgePack(), null, 2));
  if (command === 'products') return console.log(JSON.stringify(rankProducts(), null, 2));
  if (command === 'route') return console.log(JSON.stringify(await routeTaskWithProvider(args.join(' ')), null, 2));
  if (command === 'sync-health') return console.log(JSON.stringify(syncHealth(), null, 2));
  console.error('Uso: node scripts/obsidian-harness.mjs <pack|products|route|sync-health "objetivo">');
  process.exitCode = 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
