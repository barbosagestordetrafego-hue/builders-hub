# Looply 2.0 Control Room Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` or `superpowers:executing-plans` to implement this plan task-by-task. Cada tarefa termina com verificação independente.

**Goal:** Transformar o Looply 2.0 em uma fila operacional de decisões de tráfego que identifique contas, campanhas, conjuntos e criativos que precisam de atenção, registre a otimização executada e cobre a revisão do resultado.

**Architecture:** Manter o Looply 2.0 em repositório privado separado. O Builders Hub continua sendo a fonte de skills, KBs, contratos de dados e roteamento de agentes. O primeiro incremento reutiliza as tabelas e componentes existentes; novas tabelas só entram se o modelo JSONB atual não suportar consulta e histórico confiáveis.

**Tech Stack:** Next.js 14 App Router, TypeScript, React Query, Tailwind, Supabase/PostgreSQL, Meta Graph API, Google Ads/GA4, Vercel AI SDK já instalado.

**Spec:** `/Users/vitorbarbosa/Documents/traffic-hub/docs/AUDIT_GESTAO_PROPOSAL.md`, `/Users/vitorbarbosa/Documents/traffic-hub/docs/architecture/architecture.md`, `/Users/vitorbarbosa/Documents/builders-hub-main/obsidian-vault/conversas/2026-09-16-plano-controle-gestor-trafego.md`

## Global Constraints

- O repositório do Looply será privado; nenhum código, `.env`, token, cliente ou dado pessoal será publicado no Builders Hub público.
- O front-end existente é preservado; mudanças de UI entram como extensão do design atual.
- A primeira versão é read-only para plataformas de anúncios; alterações reais exigem aprovação humana.
- O fluxo de dados deve atingir pelo menos campanha, conjunto/ad set e anúncio/criativo antes de prometer análise criativo por criativo.
- Não criar outro dashboard paralelo.
- Reutilizar `optimization_opportunities`, `decision_log`, `checkin_snapshots`, `metrics_cache` e os componentes atuais antes de criar schema novo.
- Toda recomendação deve exibir fonte, período, confiança e ausência de dados quando aplicável.
- GitHub, repositório remoto e deploy são responsabilidade do agente DevOps.

---

### Task 0: Preparar o repositório privado

**Arquivos:**
- Criar repositório Git local em `/Users/vitorbarbosa/Documents/traffic-hub`.
- Criar repositório privado remoto com nome `looply-2-0` ou equivalente aprovado pelo proprietário.
- Verificar `/Users/vitorbarbosa/Documents/traffic-hub/.gitignore` antes do primeiro commit.

**Interfaces:**
- Produz: repositório versionado do Looply com histórico inicial e remoto privado.

- [ ] Recuperar autenticação GitHub com `gh auth login -h github.com` usando fluxo de dispositivo; o token atual de `barbosagestordetrafego-hue` está inválido.
- [ ] Confirmar que `.env`, `.env.local`, `.next`, `node_modules`, logs e arquivos de credencial estão ignorados.
- [ ] Inicializar Git, adicionar somente código e documentação do Looply e criar o commit `chore: baseline do looply 2.0`.
- [ ] Criar o remoto como privado e fazer o primeiro push somente depois de validar o conteúdo do commit.
- [ ] Registrar no README do Looply que `builders-hub-main` é a fonte de contexto e que `bases/traffic-data` é o contrato local de integração.

Verificação:

```bash
cd /Users/vitorbarbosa/Documents/traffic-hub
git status --short
git log --oneline -1
gh repo view --json name,isPrivate,url
```

Resultado esperado: `isPrivate: true`, nenhum segredo no commit e working tree limpo.

### Task 1: Estabelecer baseline executável

**Arquivos:**
- Ler: `/Users/vitorbarbosa/Documents/traffic-hub/package.json`
- Ler: `/Users/vitorbarbosa/Documents/traffic-hub/CLAUDE.md`
- Testar: projeto inteiro, sem alteração de código.

**Interfaces:**
- Produz: relatório de baseline com falhas atuais separadas de falhas introduzidas pelo Control Room.

- [ ] Executar `npm run lint`.
- [ ] Executar `npm run typecheck`.
- [ ] Executar `npm test -- --runInBand`.
- [ ] Executar `npm run build`.
- [ ] Registrar versões, erros e total de testes em `docs/BASELINE_LOOPLY.md`.
- [ ] Não corrigir problemas não relacionados durante esta tarefa.

### Task 2: Fechar o contrato de dados de granularidade

**Arquivos:**
- Modificar: `src/lib/meta-client.ts`
- Modificar: `src/types/metrics.ts`
- Modificar: `src/app/api/meta/metrics/route.ts`
- Testar: `src/__tests__/lib/meta-client.test.ts`, `src/__tests__/api/meta/metrics.test.ts`

**Interfaces:**
- Consome: `Client.meta_account_id`, `MetricPeriod`, cache existente e token já usado pelo cliente Meta.
- Produz: resposta normalizada com `account`, `campaigns`, `adsets` e `ads`, cada item contendo id, nome, status quando disponível, gasto, impressões, cliques, leads, CTR, CPC, CPL e período.

- [ ] Escrever testes para normalização de uma resposta com níveis `campaign`, `adset` e `ad`.
- [ ] Escrever teste para ausência de um nível, retornando array vazio e aviso de cobertura, sem inventar dados.
- [ ] Implementar chamadas mínimas à Graph API com `level=campaign`, `level=adset` e `level=ad`; limitar paginação e volume por conta para evitar carga desnecessária.
- [ ] Reutilizar `periodToMetaPreset`, `fetchGraph`, tratamento de erros e cache existentes.
- [ ] Expor no envelope da API a cobertura real dos níveis consultados.
- [ ] Rodar os testes unitários e de rota.

### Task 3: Transformar dados em oportunidades priorizadas

**Arquivos:**
- Criar ou adaptar: `src/lib/decision-engine.ts`
- Criar: `src/lib/decision-engine.test.ts`
- Modificar: tipos de métricas somente se necessário.

**Interfaces:**
- Consome: métricas normalizadas por conta/campanha/ad set/anúncio, metas do cliente, período e histórico de otimização.
- Produz: `DecisionCandidate` com `clientId`, `entityType`, `entityId`, `title`, `priority`, `reason`, `evidence`, `recommendedAction`, `confidence`, `sourcePeriod` e `reviewAt`.

- [ ] Definir regras determinísticas pequenas e auditáveis para: pace abaixo/acima da meta, queda relevante de conversão, criativo sem entrega, gasto sem resultado e item sem dados suficientes.
- [ ] Escrever um teste por regra, incluindo o caso `SEM DADO`.
- [ ] Ordenar por impacto esperado e urgência; não ordenar apenas por percentual.
- [ ] Fazer cada recomendação apontar a métrica e o período que a sustentam.
- [ ] Não executar pausa, edição de orçamento ou alteração de criativo.

### Task 4: Persistir o ciclo de otimização

**Arquivos:**
- Reutilizar primeiro: `operational_playbook.optimization_opportunities` e `timeline_roadmap.decision_log`.
- Modificar: `src/lib/supabase/queries/context.ts`.
- Modificar: `src/lib/types/client-context.ts`.
- Criar testes para leitura e atualização do ciclo.

**Interfaces:**
- Consome: `DecisionCandidate`.
- Produz: registro com `status` (`proposta`, `aprovada`, `executada`, `revisar`, `encerrada`), `optimizationType`, `entityType`, `entityId`, `action`, `baseline`, `executedAt`, `reviewAt`, `outcome`, `owner` e `evidence`.

- [ ] Verificar se os JSONB existentes conseguem armazenar e recuperar esses campos sem perder entradas antigas.
- [ ] Adicionar funções de leitura e atualização por cliente sem duplicar os wrappers atuais do Supabase.
- [ ] Se a consulta multi-cliente ficar lenta ou ambígua com JSONB, documentar a evidência e só então criar uma tabela `optimization_decisions` com RLS por `client_id`.
- [ ] Criar teste de round-trip: salvar decisão, ler decisão, atualizar resultado.
- [ ] Registrar cada decisão com data de revisão obrigatória.

### Task 5: Construir o Control Room

**Arquivos:**
- Criar: `src/app/control-room/page.tsx`
- Criar: `src/components/control-room/DecisionQueue.tsx`
- Criar: `src/components/control-room/DecisionCard.tsx`
- Criar: `src/components/control-room/DecisionFilters.tsx`
- Reutilizar: `src/components/dashboard/StatusBadge.tsx`, `MetricCard.tsx`, layout e tokens atuais.

**Interfaces:**
- Consome: lista de clientes, candidatos priorizados, histórico de decisões e estado de sincronização.
- Produz: visão única da fila e abertura do detalhe do cliente sem remover o dashboard atual.

- [ ] Exibir primeiro a fila de decisões, não uma grade de métricas.
- [ ] Cada card deve mostrar cliente, entidade analisada, prioridade, evidência, ação sugerida, última otimização e próxima revisão.
- [ ] Permitir filtros por cliente, prioridade, status, plataforma e tipo de entidade.
- [ ] Exibir estado explícito para sem dados, dado vencido, integração indisponível e baixa confiança.
- [ ] Permitir aprovar, marcar como executada e agendar revisão apenas como registro interno; nenhuma ação externa automática.
- [ ] Criar teste de renderização para fila vazia, fila com decisão e erro de dados.

### Task 6: Conectar o agente de campanhas ao contexto real

**Arquivos:**
- Modificar: `src/lib/agent-prompts.ts`.
- Modificar: `src/app/api/agents/route.ts`.
- Modificar: `src/components/gestao/AgentDrawer.tsx`.
- Testar: prompts e rota de agentes.

**Interfaces:**
- Consome: `DecisionCandidate`, métricas granulares, contexto do cliente e histórico de otimizações.
- Produz: análise explicável que pode virar decisão registrada, sem executar mutações.

- [ ] Injetar somente dados presentes e suas fontes.
- [ ] Pedir ao agente uma saída estruturada: diagnóstico, evidências, ação sugerida, risco, confiança e data de revisão.
- [ ] Rejeitar resposta que invente métrica ou recomende alteração sem evidência.
- [ ] Manter Copy e Check-in funcionando sem alterar seus contratos.
- [ ] Testar que a análise de campanhas cita nível, entidade e período.

### Task 7: Verificação operacional e deploy privado

**Arquivos:**
- Atualizar: `docs/CHANGELOG.md` ou `CHANGELOG.md` existente.
- Atualizar: `CLAUDE.md` com o fluxo real do Control Room.
- Atualizar: documentação de setup de ambiente.

- [ ] Rodar `npm run lint`, `npm run typecheck`, `npm test -- --runInBand` e `npm run build`.
- [ ] Testar uma conta com dados reais em modo somente leitura e uma conta sem dados.
- [ ] Confirmar que tokens não aparecem em logs, payloads do frontend ou commits.
- [ ] Fazer deploy em ambiente privado/preview pelo agente DevOps.
- [ ] Medir o baseline inicial: tempo de preparação por cliente, tempo entre alerta e decisão, decisões revisadas no prazo e proporção de recomendações sem dados.
- [ ] Só depois de uma semana de uso decidir se a próxima restrição é cobertura de dados, qualidade das recomendações ou persistência do histórico.

## Decisão de arquitetura

Não juntar fisicamente o Looply com o Builders Hub. O Looply precisa de ciclo próprio de deploy, secrets, banco e versionamento privado; o Builders Hub precisa continuar leve e compartilhável. A integração correta é um contrato unidirecional:

```text
Builders Hub
  ├── skills, KBs, agentes e specs
  └── bases/traffic-data/clients-reference.json
                  ↓ sync
Looply 2.0
  ├── Next.js + Supabase + UI existente
  ├── métricas normalizadas
  ├── fila de decisões
  └── histórico de otimizações
```

## Estado atual e bloqueios

- O front-end existente deve ser preservado e ampliado.
- A Story 2.1 de Gestão Tática está documentada como implementada.
- O cliente Meta atual normaliza conta e campanhas; ainda não entrega ad sets e anúncios/criativos.
- O arquivo de implementação registra 343 testes passando historicamente; o baseline atual ainda precisa ser executado.
- O Looply não possui `.git` local.
- A autenticação GitHub atual está inválida; o push privado depende de `gh auth login`.
