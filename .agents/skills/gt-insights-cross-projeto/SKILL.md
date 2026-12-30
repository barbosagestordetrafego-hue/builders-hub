---
name: gt-insights-cross-projeto
description: Consulta o cérebro cross-projeto em bases/cerebro-insights/ e entrega um Briefing de Insights Aplicáveis — o que já funcionou (e o que falhou) em outros clientes que se aplica ao projeto atual. Também registra aprendizados de campanha encerrada de volta no cérebro. Use sempre que começar com cliente/projeto novo e quiser saber por onde começar, antes de recomendar estratégia ou verba, ou ao fechar uma campanha e quiser guardar o que aprendeu. Dispare com "por onde começo nesse cliente", "já testamos isso em outro lugar?", "o que funcionou em cliente parecido", "guardar esse aprendizado".
area: gt
author: vitorbarbosa
version: 1.1.0
---

# Skill: gt-insights-cross-projeto

**Papel:** GT (Gestor de Tráfego)
**Quando usar:** Sempre que o usuário mencionar um novo cliente/projeto e quiser saber por onde começar, ou quando quiser alimentar o cérebro com aprendizados de uma campanha encerrada.

---

## O que esta skill faz

Consulta o `bases/cerebro-insights/` — o cérebro cross-projeto — e entrega um **Briefing de Insights Aplicáveis** para o novo projeto. Também poda dados via MCP (Windsor.ai) para enriquecer os insights com benchmarks ao vivo.

Dois modos:
- **CONSULTAR** — novo projeto chegou, puxar o que já funcionou em similares
- **ALIMENTAR** — campanha encerrada, registrar aprendizados no cérebro

---

## MODO CONSULTAR (novo projeto)

### Passo 1 — Contexto do novo projeto

Pergunte ao usuário (se não fornecido):
1. Qual o segmento/vertical do cliente? (ex: automotivo, motos, estética, saúde, imóveis, educação, e-commerce)
2. Qual o produto/serviço exato? (ex: concessionária de motos seminovas, clínica de estética corporal)
3. Qual o objetivo da campanha? (geração de leads, vendas diretas, tráfego para loja)
4. Tem orçamento definido? (mensal em reais)

### Passo 2 — Vasculhar o cérebro

Leia todos os arquivos em `bases/cerebro-insights/verticais/`:
- Procure pelo vertical exato ou verticals relacionados (ex: "motos" → leia "automotivo" também)
- Se não encontrar vertical específico, busque padrões aplicáveis de outros segmentos

### Passo 3 — Puxar dados ao vivo via MCP (opcional)

Se o usuário tiver Windsor.ai conectado:
- Use `mcp__claude_ai_Windsor_ai__get_data` ou `mcp__claude_ai_Meta_Ads__ads_insights_industry_benchmark` para puxar benchmarks do segmento
- Pergunte ao usuário se quer incluir dados ao vivo antes de chamar

### Passo 4 — Entregar o Briefing

Gere o briefing no seguinte formato:

---

```markdown
# Briefing de Insights: {VERTICAL} → {CLIENTE}

## 🎯 Ponto de partida recomendado

Com base em {N} projetos similares no cérebro:
> [Recomendação direta de por onde começar]

---

## 🏆 Criativos que historicamente funcionam neste segmento

1. **[Formato/Hook]** — [o que fez funcionar] | CTR médio: X%
2. **[Formato/Hook]** — [o que fez funcionar] | CTR médio: X%
3. **[Formato/Hook]** — [o que fez funcionar] | CTR médio: X%

**Padrão comum:** [o que conecta esses criativos]

---

## 📐 Estrutura de campanha recomendada

- **Objetivo:** [conversão / lead gen / tráfego]
- **Conjuntos:** [quantos, como segmentar]
- **Lance:** [estratégia recomendada]
- **Orçamento inicial:** [sugestão baseada no histórico]

---

## 👥 Audiências para testar primeiro

1. [Audiência 1] — motivo
2. [Audiência 2] — motivo
3. [Audiência 3] — motivo

---

## 📊 Benchmarks de referência

| Métrica | Mínimo aceitável | Bom | Excelente |
|---------|-----------------|-----|-----------|
| CPL | R$ X | R$ X | R$ X |
| CTR | X% | X% | X% |
| ROAS | X | X | X |

---

## ⚠️ O que NÃO testar primeiro (já queimou)

- [Erro 1]
- [Erro 2]

---

## 📝 Fontes deste briefing

- Projetos no cérebro: [lista]
- Dados via MCP: [sim/não, data]
```

---

### Passo 5 — Perguntar se quer salvar na KB do cliente

Pergunte: "Quer que eu salve esse briefing na KB do cliente em `squads/{squad}/clientes/{cliente}/docs/briefing-insights.md`?"

Se sim, salve.

---

## MODO ALIMENTAR (registrar aprendizados)

### Passo 1 — Identificar a campanha

Pergunte:
1. Qual cliente e qual período?
2. Qual vertical/segmento?
3. Acesso ao MCP para puxar dados automáticos? (se sim, use Windsor.ai)

### Passo 2 — Puxar dados da campanha via MCP

Se Windsor.ai disponível:
- Chame `mcp__claude_ai_Windsor_ai__get_data` para métricas do período
- Identifique os top 3 anúncios por resultado (conversões ou leads)
- Identifique os conjuntos com melhor CPL/ROAS

Se não disponível:
- Peça ao usuário para colar os principais dados (CPL, CTR, quais criativos performaram)

### Passo 3 — Montar card de insight

Formate os dados como um card de insight seguindo o `_template-vertical.md`.

### Passo 4 — Salvar no cérebro

1. Verifique se já existe `bases/cerebro-insights/verticais/{vertical}/insights.md`
2. Se não existe: crie a pasta e arquivo usando o template
3. Se existe: adicione ao topo das seções relevantes (não sobrescreva dados anteriores)
4. Atualize o MOC-Insights.md com a data da última atualização

---

## Regras da skill

- NUNCA invente benchmarks. Se não tem dado real, diga "sem dado histórico — use o primeiro projeto para calibrar"
- Quando o cérebro estiver vazio para aquele vertical, diga explicitamente: "Ainda não temos histórico neste segmento. Este será o projeto pioneiro. Após a campanha, rode `/gt-insights-cross-projeto` em modo alimentar para registrar."
- Sempre cite de quais projetos vieram os insights no briefing
- Ao recomendar mudança de campanha (pausar, ajustar orçamento), ofereça executar via MCP usando `execute_action` após confirmação do usuário
