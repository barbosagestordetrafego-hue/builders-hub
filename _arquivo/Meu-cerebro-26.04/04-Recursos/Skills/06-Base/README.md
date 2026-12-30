---
date: 2026-05-26
type: categoria-skills
tags: [base, setup, administração, hub]
---

# 🏗️ Base — Ferramentas de Administração

Skills de setup, manutenção e administração do Builders Hub — rodadas pelo admin ou quando o setup quebra.

---

## 🎯 Principais Skills

### 1. **contexto**
Lê TODOS os arquivos em uma KB (cliente, squad, projeto), gera CLAUDE.md/AGENTS.md, cria/atualiza Mission Control com OKRs, apostas, combinados, personas e histórico.

**Quando usar:**
- Quer que a IA "conheça" um cliente/squad/projeto
- Tem KB com dados e quer gerar contexto automático
- Precisa atualizar Mission Control (OKRs, apostas, combinados, personas)
- Novos clientes/projetos

**Resultado:**
- CLAUDE.md atualizado com contexto da KB
- AGENTS.md com recomendações de agentes
- Mission Control completo (se for cliente)
- IA pronta pra trabalhar

---

### 2. **novo-cliente**
Cria pasta de cliente dentro de squad com estrutura padrão (calls/, checkins/, docs/, campanhas/, mission-control/), CLAUDE.md/AGENTS.md iniciais e links.md.

**Quando usar:**
- Recebeu cliente novo
- Quer criar estrutura padronizada

**Resultado:**
- Pasta pronta com 100% da estrutura
- Links úteis salvos (NotebookLM, Drive, site)

---

### 3. **novo-squad**
Cria pasta de squad com README de membros e estrutura padrão.

**Quando usar:**
- Novo squad iniciando
- Quer organizar novo time/grupo de clientes

**Resultado:**
- Pasta pronta
- README com membros

---

### 4. **novo-projeto** / **novo-cliente**
Cria pasta de projeto em bases/ com estrutura padrão (diferente de cliente — não é dentro de squad).

**Quando usar:**
- Novo projeto que não é de cliente (base de conhecimento, documentação, dados)

---

### 5. **onboarding**
Configura ambiente completo — valida git/gh 100%, instala dependências, ensina repositório, cada skill, fluxo de sync/compartilhamento.

**Quando usar:**
- Primeira vez usando repositório
- Setup git/gh/sync quebrou
- Quer re-validar ambiente

---

### 6. **sync-hub**
Puxa skills mais recentes do repo público, mostra diff do que mudou, regenera REGISTRY.md. Preserva arquivos pessoais (clientes/, bases/).

**Quando usar:**
- Quer baixar skills novas do time
- Time compartilhou skill nova
- Quer atualizar seu hub

---

### 7. **criador-de-skills**
Cria skills novas ou melhora existentes. Força prefixo de papel ({prefixo}-{nome}), escreve em .claude/skills/ E .agents/skills/ ao mesmo tempo.

**Quando usar:**
- Quer criar skill nova
- Transformar workflow que funcionou em skill reutilizável
- Editar skill existente

---

### 8. **compartilhar-skill**
Empacota skill local e abre PR no Builders Hub público. Valida nome, frontmatter, duplo-write, resolve conflitos com origin/main.

**Quando usar:**
- Skill ficou boa e quer compartilhar com time
- Publicar skill no hub
- Enviar skill pro repo

---

## 🔄 Fluxo Típico de Novo Cliente

```
[1] /novo-cliente (cria estrutura)
        ↓
[2] Preenche KB (form, transcript, docs)
        ↓
[3] /contexto (gera CLAUDE.md + Mission Control)
        ↓
[4] Pronto pra operar (roleplay, check-in, etc)
```

---

## 📋 Pré-requisitos

| Skill | Pré-requisito | Descrição |
|---|---|---|
| **contexto** | Pasta com dados | Pode ser vazia (vai gerar com IA) |
| **novo-cliente** | Nenhum | Pergunta squad e cria |
| **novo-squad** | Nenhum | Pergunta membros |
| **onboarding** | Nenhum | Roda sempre que setup quebrar |
| **sync-hub** | Git OK | Repo clonado, branches OK |
| **criador-de-skills** | Nenhum | Força prefixo + duplo-write |
| **compartilhar-skill** | Skill pronta | Em .claude/skills/ E .agents/skills/ |

---

## 🔗 Conexões

- **Tudo começa com `/novo-cliente`** — entrada pro workflow de novo cliente
- **`/contexto` = coração do setup** — alimenta todas as outras skills
- **`/criador-de-skills` → `/compartilhar-skill`** — cria e compartilha skills novas

---

## 📊 Próxima Ação

→ [[../_QUICK-START]] — veja as 5 skills top pra começar hoje
