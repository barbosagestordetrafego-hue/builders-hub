---
date: 2026-05-26
type: categoria-skills
tags: [gt, tráfego, performance, meta-ads, google-ads]
---

# 📊 GT — Tráfego e Performance

Skills para gestores de tráfego, performance marketers e especialistas em otimização de campanhas.

---

## 🎯 Funções Principais

### 1. **v4mos-dados-meta-ads** ⭐ MAIS USADO
Puxa dados frescos de Meta Ads — aceita pergunta em linguagem natural ("leads dessa semana", "ROAS do mês passado", "qual ad gastou mais").

**Quando usar:**
- Precisa de qualquer número de Meta Ads (CTR, CPM, CPL, ROAS, leads, spend, quality ranking)
- Quer breakdowns por plataforma, região, demografia, criativo
- Precisa de dados pra entrada de check-in/roleplay

**Resultado:**
- Dados em qualquer formato (tabela, gráfico, CSV, HTML, PDF)
- Análise rápida sem entrar no Ads Manager
- Pronto pra colar no Growth Pack, check-in ou apresentação

---

### 2. **gt-pedro-sobral** — Auditoria de Campanhas
Auditor de campanhas com metodologia **Pedro Sobral** — diagnostica Meta Ads e Google Ads, identifica o que está errado e entrega ações concretas.

**Quando usar:**
- Tem dados de campanha (colados ou via v4mos)
- Quer saber o que otimizar, escalar, desativar
- Ouviu "lead ruim", "CPL alto", "ROAS baixo", "conta não gasta"
- Quer revisar estrutura da conta ou diagnosticar por que não performa

**Resultado:**
- Diagnóstico bloco-a-bloco (segmentação, lances, criativo, targeting)
- Ações concretas pra próximos 7 dias
- Onde o dinheiro está sendo desperdiçado
- Prioridades de teste

---

### 3. **gt-pixel-diagnostico** 🔴 CRÍTICO
Diagnóstico de pixel Meta — lê logs, identifica disparos faltando, valida setup GTM, entrega relatório com recomendações de fix.

**Quando usar:**
- Landing page foi publicada mas eventos não aparecem no Meta Ads Manager
- Conversões foram registradas antes, agora pararam
- Alguns eventos disparam, outros não
- Precisa validar que GTM está correto
- Setup de pixel pré-migração ou pós-mudança de plataforma

**Resultado:**
- Diagnóstico em 3 camadas (Meta → eventos → implementação)
- Causa raiz identificada com precisão
- Ações exatas pra consertar (não generalizações)
- Validação pronta pra testar o fix

---

### 4. **gt-preenche-growth-pack**
Puxa MQL (L2), SQL (L3) e Vendas (L4) do Kommo CRM e entrega pronto pra colar no Growth Pack.

**Quando usar:**
- Precisa preencher Growth Pack (diário, semanal, mensal)
- Quer evitar entrada manual de dados do Kommo
- Kommo está conectado no workspace

**Resultado:**
- Números prontos pra copiar/colar
- Config do cliente salva pra próximas rodadas (subdomínio, token, Sheets ID)
- Economia de 15-20min por cliente

---

### 5. **gt-automacao-mql-kommo-meta**
Configura automação **LeadQualificado** — quando comercial move lead pra "qualificado" no Kommo, evento é disparado automaticamente pro Meta via Conversions API.

**Quando usar:**
- Quer otimizar campanhas pra leads qualificados (não só leads)
- Kommo está sendo usado como CRM (com pipeline definido)
- Quer Meta ver a qualificação em tempo real

**Resultado:**
- Automação n8n pronta (webhook Kommo → evento Meta)
- Meta otimizando pra lead qualificado, não lead genérico
- ROAS real melhor (otimização + realidade)

---

### 6. **gt-analise-monetizacao-clientes**
Varre base de clientes, identifica oportunidades de upsell/upgrade/renovação com expansão.

**Quando usar:**
- Quer saber quais clientes têm potencial de crescimento
- Antes de reuniões de check-in, pra argumentar expansão de serviço
- No início do mês pra priorizar prospecção interna

**Resultado:**
- Semáforo de oportunidade (vermelho/amarelo/verde)
- Score de qualificação
- Produtos recomendados com justificativa
- Plano de ação pra cada cliente

---

### 7. **gt-arquitetura-tracking-completo-lp**
Arquitetura profissional de tracking — mapeia jornada 100%, padroniza eventos em GTM, estrutura automação n8n, cria validação de conversão.

**Quando usar:**
- Vai montar nova LP com tracking robusto
- Quer rastrear leads do início ao fim (de anúncio até CRM)
- Integra com Kommo/Sheets e quer automação
- Detectar gargalos de funil
- Preparar LP pra escala (tracking enterprise)

**Resultado:**
- JSON GTM pronto pra implementar
- Workflow n8n pronto (conversões → CRM → Meta)
- Estrutura de Sheets automática
- Validação de conversão end-to-end

---

## 🔄 Fluxo Típico de Campanha

```
[1] Tem dados de Meta Ads
        ↓
[2] /v4mos-dados-meta-ads (puxa números frescos)
        ↓
[3] /gt-pedro-sobral (diagnostica + prioriza)
        ↓
[4] Implementa ações
        ↓
[5] /v4mos-dados-meta-ads (valida resultado)
```

---

## 🔄 Fluxo Típico de Growth Pack

```
[1] Hora de preencher Growth Pack
        ↓
[2] /gt-preenche-growth-pack (MQL/SQL/Vendas do Kommo)
        ↓
[3] Copia/cola e pronto
```

---

## 🔄 Fluxo Típico de Automação

```
[1] Tem Kommo como CRM com pipeline
        ↓
[2] /gt-automacao-mql-kommo-meta (configura webhook)
        ↓
[3] Meta começa a receber LeadQualificado
        ↓
[4] Campanha otimiza pra lead real, não lead genérico
```

---

## 📋 Pré-requisitos por Skill

| Skill | Pré-requisito | Descrição |
|---|---|---|
| **v4mos-dados-meta-ads** | Conta Meta Ads | Credenciais em `clientes/<cliente>/.env` |
| **gt-pedro-sobral** | Dados de campanha | Colados ou via v4mos |
| **gt-pixel-diagnostico** | Pixel ID + URL | Meta Pixel ou GTM ID |
| **gt-preenche-growth-pack** | Kommo conectado | Token + subdomínio + Sheets ID |
| **gt-automacao-mql-kommo-meta** | Kommo + Meta | Webhook Kommo + credenciais Meta |
| **gt-arquitetura-tracking-completo-lp** | Requisitos de LP | GTM, CRM, eventos customizados |
| **gt-analise-monetizacao-clientes** | Base de clientes | Pastas em `squads/{squad}/clientes/{cliente}/` |

---

## 💡 Dicas

- **Dados sempre com v4mos** — nunca entre no Ads Manager manualmente pra tirar relatório. Economize tempo.
- **Pedro Sobral semanal** — rode auditoria todo domingo/segunda pra diagnosticar antes da semana.
- **Growth Pack = entrada do check-in** — preencha todo dia, não uma vez por semana.
- **Tracking antes de escalar** — configure tracking + automação ANTES de aumentar verba. Depois é tarde.
- **Oportunidades mensalmente** — rode análise de monetização todo mês pra ver quem cresceu, quem está em risco.

---

## 🔗 Conexões com Outras Skills

- **[[../01-Account/account-checkin-roleplay]]** — Entre com dados frescos (v4mos) no roleplay
- **[[../01-Account/account-checkin-review]]** — Após call, rode Pedro Sobral pra validar estratégia conversada
- **[[../07-Fontes/v4mos-dados-meta-ads]]** — Vive aqui (é a fonte de dados de Meta)
- **[[../03-Designer/designer-criar-lp]]** — Antes de escalar LP, configure tracking com gt-arquitetura
- **[[../06-Base/contexto]]** — Carregue base de clientes quando rodar análise de monetização

---

## 📊 Próxima Ação

→ [[../_QUICK-START]] — veja as 5 skills top pra começar hoje
