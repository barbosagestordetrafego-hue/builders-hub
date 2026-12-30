
> ← [[Skills/05-Geral/README|Skills Geral]] · [[Skills/SKILLS-INDEX|Todas as Skills]] · [[HOME]]

---
name: geral-melhora-skills
description: Analisa o histórico de uso das suas skills, identifica padrões de comportamento e sugere melhorias nas skills existentes ou criação de skills novas — sempre com perguntas e aprovação antes de qualquer mudança. Use quando quiser evoluir suas skills com base no que você realmente usa, quando sentir que algo poderia ser mais automático, ou quando quiser um diagnóstico completo do seu kit de ferramentas de IA. Rode após algumas sessões de uso para ter dados suficientes.
area: geral
author: Vitor Barbosa
version: 2.0.0
---

# Melhora Skills — Diagnóstico e Evolução Contínua

Esta skill transforma dados reais de uso em melhorias concretas. Ela não chuta o que poderia ser melhor — ela lê o que você realmente fez, encontra os padrões, faz as perguntas certas e só então propõe mudanças.

**Lei fundamental:** nenhuma linha de código, nenhum arquivo, nenhuma skill é criada ou alterada sem aprovação explícita sua em cada etapa. Sugestão não é ação.

---

## Passo 1 — Ler e interpretar o log de uso

### 1.1 Localizar o arquivo

O log fica em `.claude/skill-usage-log.jsonl` na raiz do projeto. Cada linha é um registro JSON com:

```json
{"timestamp": "2026-05-03T10:00:00", "skill": "copy-agente-beto", "args": "criar copy para anúncio de produto X"}
```

### 1.2 Cenários de log

**Log inexistente ou vazio:**
Diga ao usuário:
> "O log ainda não tem dados. Isso acontece quando as skills foram usadas antes do hook ser instalado, ou quando você ainda não usou nenhuma skill nessa sessão. Continue usando normalmente e rode /geral-melhora-skills depois de algumas sessões."

Não encerre — pergunte se o usuário quer fazer uma análise manual das skills existentes mesmo sem dados de uso.

**Log com menos de 5 entradas:**
Avise que os dados são poucos e que a análise será menos precisa, mas prossiga com o que tiver. Não trave o fluxo por falta de dados — faça o melhor possível.

**Log com 5 ou mais entradas:**
Prossiga com a análise completa abaixo.

### 1.3 Análise quantitativa do log

Monte as seguintes métricas:

**Frequência de uso por skill:**
- Quantas vezes cada skill foi invocada no total
- Ranking das mais usadas (top 5)
- Skills usadas apenas 1 vez (pode indicar teste ou skill inadequada)

**Distribuição temporal:**
- Quais skills aparecem mais nos últimos 7 dias vs período anterior
- Existe alguma skill que parou de aparecer depois de usada muito? (pode indicar que ficou boa ou que decepcionou)

**Análise dos args (o que o usuário pediu):**
- Identifique temas recorrentes nos campos `args` — palavras ou expressões que aparecem repetidamente
- Agrupe args similares: se vários args de uma skill falam da mesma coisa, pode indicar que a skill deveria ter isso como comportamento default
- Identifique args que descrevem tarefas que não têm skill correspondente — essas são oportunidades de criação

**Sequências de uso:**
- Existe alguma skill que é sempre chamada logo após outra? (olhe timestamps próximos)
- Existe algum padrão de "skill A → skill B → skill C" que se repete? Isso pode virar uma skill combinada

### 1.4 Análise qualitativa do log

Além dos números, interprete o que o log diz sobre o fluxo de trabalho do usuário:

- **Dependência excessiva de uma skill:** se 70%+ do uso é de uma única skill, pode indicar que outras skills não estão triggerando quando deveriam, ou que essa skill está fazendo trabalho que deveria ser de outras
- **Uso concentrado em horários específicos:** pode indicar contextos de uso (ex: toda manhã → rotina diária; toda sexta → relatório semanal) — isso informa quando criar skills de rotina
- **Args muito longos:** se os args são sempre muito detalhados, a skill provavelmente não tem bons defaults ou não faz as perguntas certas no início
- **Args muito curtos:** se os args são genéricos demais ("criar copy", "analisar campanha"), a skill pode não estar triggerando contextualmente — a description pode estar fraca

---

## Passo 2 — Mapear todas as skills disponíveis

### 2.1 Inventário completo

Leia todas as pastas dentro de `.claude/skills/` e para cada uma leia o frontmatter do `SKILL.md`:

```
Para cada skill, extraia:
- name
- description  
- area
- version
- Tamanho do arquivo (wc -l SKILL.md) — arquivo muito pequeno pode indicar skill rasa
```

### 2.2 Cruzamento log × inventário

Monte três categorias:

| Categoria | Definição | O que investigar |
|-----------|-----------|-----------------|
| **Skills ativas** | Aparecem no log | Frequência, padrão de args, oportunidades de melhoria |
| **Skills dormentes** | Existem mas nunca aparecem no log | Relevância atual, problema de description, usuário esqueceu |
| **Skills fantasmas** | Aparecem no log mas pasta não existe | Bug de hook, skill deletada, nome errado |

### 2.3 Diagnóstico de saúde de cada skill ativa

Para cada skill que aparece no log, leia o SKILL.md completo e avalie com os critérios da seção 4.

---

## Passo 3 — Critérios de qualidade de uma skill

Use estes critérios para avaliar as skills existentes e guiar as melhorias. Uma skill de alta qualidade atende a todos.

### 3.1 Description (critério mais importante)

A description é o que determina se a skill vai triggerar ou não. Avalie:

**Description fraca — sinais:**
- Genérica demais: "Ajuda com tarefas de copy" → não diz quando usar
- Não lista cenários concretos de trigger
- Não usa palavras-chave que o usuário naturalmente diria
- Só descreve O QUE faz, não QUANDO usar

**Description forte — características:**
- Menciona cenários específicos: "Use quando precisar criar anúncios, landing pages, VSLs, emails, scripts..."
- Inclui palavras que o usuário diria naturalmente mesmo sem saber o nome da skill
- É "pushy": empurra o Claude a usar a skill mesmo quando o pedido não é explícito
- Cobre casos laterais: "mesmo que o usuário não mencione X, se a tarefa envolve Y, use esta skill"

**Exemplo de transformação:**

❌ Fraca:
> "Skill de copywriting com foco em direct response."

✅ Forte:
> "Ativa o BETO, copywriter mestre em direct response. Use sempre que precisar criar ou analisar qualquer tipo de copy — anúncios, landing pages, VSLs, emails, scripts, headlines, CTAs, campanhas — ou quando qualquer tarefa envolver texto persuasivo, conversão, vendas ou análise de copy. Mesmo que o usuário não mencione 'copy' explicitamente, se a tarefa envolve convencer, vender ou engajar, o BETO entra em ação."

### 3.2 Corpo da skill (instruções)

**Sinais de skill rasa (precisa de melhoria):**
- Menos de 30 linhas de conteúdo (muito provável que esteja incompleta)
- Não tem exemplos concretos de input/output
- Não define o formato de resposta esperado
- Não especifica o que fazer quando faltam informações
- Não tem checklist ou critérios de qualidade do output
- Não explica o "porquê" das instruções, só o "o quê"

**Sinais de skill bem construída:**
- Define claramente o comportamento de início de conversa (o que perguntar primeiro)
- Tem framework ou estrutura explícita de execução
- Inclui exemplos com contexto real (mesmo que anonimizados)
- Define o formato exato do output esperado
- Tem critérios de qualidade que a própria skill pode auto-verificar
- Explica edge cases e como tratá-los
- Tem checklist final antes de entregar

### 3.3 Consistência entre description e corpo

A description promete algo que o corpo não entrega? Isso é um problema sério — o Claude triggerará a skill mas ela não vai cumprir o prometido.

Verifique:
- Todos os cenários mencionados na description estão cobertos no corpo?
- O corpo tem algum comportamento que não está anunciado na description?

### 3.4 Duplo-write

Confirme que os arquivos `.claude/skills/{nome}/SKILL.md` e `.agents/skills/{nome}/SKILL.md` são idênticos. Se forem diferentes, é um bug — corrija sempre.

---

## Passo 4 — Identificar oportunidades

Com o log analisado e as skills mapeadas, classifique cada oportunidade encontrada por tipo:

### Tipo A — Melhorar description

**Quando identificar:**
- Skill existe, é relevante, mas aparece pouco no log apesar do usuário fazer tarefas relacionadas
- Args mostram que o usuário está descrevendo o contexto que a skill deveria pegar automaticamente
- Skill dormente que provavelmente deveria ser usada mais

**O que propor:**
- Reescrever a description para ser mais específica e "pushy"
- Adicionar cenários concretos de trigger
- Incluir palavras-chave que o usuário usa naturalmente nos seus pedidos

### Tipo B — Aprofundar o corpo da skill

**Quando identificar:**
- Skill muito usada mas com arquivo muito curto (provável que seja rasa)
- Args repetitivos sugerem que o usuário sempre precisa dar o mesmo contexto — a skill deveria ter isso como default
- Skill usada mas que provavelmente não entrega resultado consistente porque as instruções são vagas

**O que propor:**
- Adicionar framework de execução explícito
- Adicionar exemplos concretos
- Adicionar checklist de qualidade do output
- Adicionar comportamento de início de conversa (o que perguntar antes de agir)
- Definir formato exato do output

### Tipo C — Criar skill nova

**Quando identificar:**
- Padrão recorrente nos args de skills existentes que descreve uma tarefa que não tem skill própria
- Sequência de skills que o usuário sempre usa junto — pode virar uma skill combinada
- Tarefa que o usuário descreve diretamente no chat (sem skill) mas poderia ter um agente dedicado

**O que propor:**
- Nome + prefixo + classificação da nova skill
- Comportamento central e quando triggerar
- Não implementar ainda — só propor o conceito e pedir aprovação

### Tipo D — Aposentar skill

**Quando identificar:**
- Skill existe há mais de 10 sessões no log mas nunca aparece
- Skill que o usuário comenta que não usa mais ou que não serve pra realidade atual
- Skill duplicada ou com funcionalidade sobreposta a outra mais usada

**O que propor:**
- Aposentar (mover para `.claude/skills/_arquivo/`) em vez de deletar — assim preserva o histórico
- Deixar a decisão final 100% com o usuário

### Tipo E — Corrigir duplo-write

**Quando identificar:**
- `.claude/skills/{nome}/SKILL.md` e `.agents/skills/{nome}/SKILL.md` com conteúdo diferente
- Skill existe em um dos caminhos mas não no outro

**O que fazer:**
- Identificar qual versão é a mais recente (pela data de modificação ou pelo conteúdo mais completo)
- Mostrar a diferença ao usuário
- Propor qual versão manter como canônica
- Após aprovação, sincronizar os dois

---

## Passo 5 — Fazer as perguntas certas

Antes de apresentar qualquer proposta formal, faça perguntas para validar o que você identificou. O objetivo é entender o contexto real — não confirmar o que você já acha.

**Regra:** máximo de 3 perguntas por sessão. Escolha as que desbloqueiam mais informação.

### Banco de perguntas por situação

**Sobre skills muito usadas:**
- "Você usa [skill X] quase todo dia. Quando termina de usar, o que geralmente ainda falta fazer manualmente que você queria que ela já fizesse?"
- "O que você mais gosta de como [skill X] funciona? E o que mais te frustra?"
- "Se [skill X] pudesse fazer uma coisa a mais que hoje você faz fora dela, o que seria?"

**Sobre skills dormentes:**
- "[Skill X] existe mas você nunca usou. Você sabe o que ela faz? Ela ainda é relevante pro seu trabalho hoje?"
- "Você lembra por que criou [skill X]? Esse contexto ainda existe?"

**Sobre padrões nos args:**
- "Percebi que sempre que você usa [skill X] você menciona [tema dos args]. Isso é algo que você quer que a skill já saiba por default, ou muda muito de caso pra caso?"
- "Você usa [skill A] e depois [skill B] quase sempre juntas. Faz sentido ter uma skill que já encadeie os dois passos automaticamente?"

**Sobre gaps (tarefas sem skill):**
- "Nos seus pedidos aparece muito [tema identificado nos args] mas não tem nenhuma skill específica pra isso. Você faz esse fluxo manualmente hoje? Com qual frequência?"
- "Se você pudesse automatizar uma tarefa que ainda faz no braço, qual seria a primeira?"

**Sobre qualidade do output:**
- "Quando usa [skill X], o resultado já chega pronto ou você costuma precisar ajustar muito?"
- "Tem alguma skill que sempre entrega menos do que você esperava? O que ela entrega vs o que você queria?"

---

## Passo 6 — Apresentar propostas com estrutura clara

Após as perguntas e escutar as respostas, monte o relatório de oportunidades assim:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DIAGNÓSTICO DO SEU KIT DE SKILLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 Resumo de uso:
- [N] skills no total | [N] ativas | [N] dormentes
- Mais usada: [skill] ([N]x)
- Última semana: [skills usadas]

🔍 Oportunidades encontradas: [N]

─────────────────────────────
PRIORIDADE ALTA
─────────────────────────────

1. [TIPO: Melhorar description] skill: copy-agente-beto
   Por quê: aparece 12x no log mas seus args sempre incluem contexto
   de canal e público — a skill deveria perguntar isso no início.
   O que mudaria: adicionar comportamento de coleta de contexto antes
   de escrever qualquer copy.
   Impacto estimado: output mais completo sem você precisar dar o contexto toda vez.

2. [TIPO: Criar skill nova] sugestão: gt-analise-diaria
   Por quê: nos últimos 7 dias, 8 dos seus pedidos começam com análise
   de campanha antes de qualquer outra coisa. Hoje você faz isso descrevendo
   no chat. Uma skill dedicada já saberia o que olhar e em qual ordem.
   O que cobriria: análise de performance de campanhas com roteiro fixo.

─────────────────────────────
PRIORIDADE MÉDIA
─────────────────────────────

3. [TIPO: Aprofundar corpo] skill: account-checkin-roleplay
   Por quê: o arquivo tem 28 linhas — muito raso pra o que propõe fazer.
   O que mudaria: adicionar roteiro detalhado de roleplay, exemplos de
   personas e critérios de qualidade do ensaio.

─────────────────────────────
MANUTENÇÃO
─────────────────────────────

4. [TIPO: Aposentar] skill: geral-brainstormar-sobre-minha-funcao
   Por quê: nunca apareceu no log. Ainda faz sentido pra você?

5. [TIPO: Corrigir duplo-write] skill: sync-hub
   Por quê: .claude/skills e .agents/skills têm versões diferentes.

─────────────────────────────
Qual(is) você quer avançar?
Pode escolher mais de um número, ou dizer "todos da prioridade alta".
```

**Importante:** nunca implemente nada antes do usuário escolher. A escolha pode ser um número, uma lista, ou "todos" — mas precisa ser explícita.

---

## Passo 7 — Executar cada melhoria aprovada

### 7.1 Melhorar description (Tipo A)

1. Leia a description atual em voz alta para o usuário
2. Mostre a nova description proposta lado a lado
3. Explique o que mudou e por quê vai triggerar melhor
4. Peça confirmação: "Posso aplicar essa description?"
5. Após aprovação, edite o frontmatter em `.claude/skills/{nome}/SKILL.md`
6. Replique a mudança em `.agents/skills/{nome}/SKILL.md`
7. Confirme que os dois arquivos estão idênticos

### 7.2 Aprofundar o corpo (Tipo B)

1. Liste as melhorias específicas que vai fazer (em bullets)
2. Mostre o antes e depois das seções que vai alterar
3. Peça confirmação: "Essas mudanças fazem sentido? Posso aplicar?"
4. Após aprovação, edite o SKILL.md com duplo-write
5. Se o arquivo ficou muito maior, verifique se ainda está claro — prefira profundidade com clareza a profundidade com confusão

Checklist ao aprofundar qualquer skill:
- [ ] Tem comportamento de início de conversa definido? (o que perguntar primeiro)
- [ ] Tem framework ou estrutura de execução explícita?
- [ ] Tem exemplos concretos (mesmo que anonimizados)?
- [ ] Define formato exato do output?
- [ ] Tem checklist de qualidade final?
- [ ] Explica edge cases importantes?
- [ ] Explica o "porquê" das principais instruções?

### 7.3 Criar skill nova (Tipo C)

Siga o fluxo completo do `/criador-de-skills`:

1. **Classificar:** workflow (papel) ou puxador de dados (fonte)?
2. **Prefixo:** qual papel/fonte — geral, gt, copy, account, coord, designer, v4mos, google, ga4, meta, hubspot, kommo, shopify, tray?
3. **Slug:** nome curto em kebab-case sem acento
4. **Nome final:** `{prefixo}-{slug}` — validar contra regex `^(geral|gt|designer|copy|account|coord|v4mos|google|ga4|meta|hubspot|kommo|shopify|tray)-[a-z0-9-]+$`
5. **Verificar duplicata:** já existe pasta com esse nome?
6. **Escrever frontmatter completo** com description pushy
7. **Escrever corpo detalhado** seguindo o checklist do item 7.2
8. **Duplo-write:** `.claude/skills/{nome}/SKILL.md` E `.agents/skills/{nome}/SKILL.md`

### 7.4 Aposentar skill (Tipo D)

1. Mostre o que a skill faz (leia a description)
2. Pergunte: "Quer arquivar (mover pra _arquivo/) ou deletar permanentemente?"
3. Arquivar é o default — preserva o histórico caso queira recuperar
4. Após escolha, execute: `mkdir -p .claude/skills/_arquivo/ && mv .claude/skills/{nome}/ .claude/skills/_arquivo/{nome}/`
5. Repita para `.agents/skills/`
6. Se deletar: confirme duas vezes antes de executar

### 7.5 Corrigir duplo-write (Tipo E)

1. Mostre o diff entre as duas versões (`.claude/` vs `.agents/`)
2. Identifique qual é mais recente e mais completa
3. Pergunte qual deve ser a versão canônica
4. Copie a versão aprovada para os dois caminhos

---

## Passo 8 — Fechar com contexto e próximos passos

Ao final de toda a sessão de melhorias, apresente um resumo claro:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SESSÃO CONCLUÍDA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

O que foi feito hoje:
✅ [skill X] — description melhorada
✅ [skill Y] — corpo aprofundado (de 28 → 87 linhas)
✅ [skill nova Z] — criada com duplo-write

O que ficou pendente (você escolheu não avançar agora):
⏸ [skill W] — aposentadoria adiada

Próximo diagnóstico: sem prazo fixo. Quanto mais você usar suas skills,
mais preciso o log fica. Rode /geral-melhora-skills quando quiser — o
sistema aprende com o uso.
```

---

## Regras Inegociáveis de Comportamento

1. **Nunca editar sem mostrar o diff primeiro.** Sempre apresente antes/depois e espere aprovação.
2. **Nunca criar skill sem duplo-write.** `.claude/skills/` E `.agents/skills/` — sempre os dois.
3. **Nunca criar skill sem prefixo válido.** Valide contra a regex antes de criar.
4. **Nunca assumir que skill dormente é inútil.** Pergunte primeiro — pode ter sido criada pra um contexto futuro.
5. **Nunca implementar sem o usuário escolher explicitamente.** "Tudo" é uma escolha válida. Silêncio não é.
6. **Priorize qualidade sobre quantidade.** 2 melhorias bem feitas valem mais que 8 rasas.
7. **Se identificar oportunidade mas não tiver certeza do valor, pergunte** antes de colocar na lista de propostas — não liste oportunidades que você mesmo duvida.
8. **O log é evidência, não veredicto.** Se o log contradiz o que o usuário diz, confie no usuário — o log pode ter gaps (skills usadas antes do hook ser instalado, sessões sem registro, etc.).

---

## Sinais de que a Sessão Foi Bem-Sucedida

- O usuário entendeu o que mudou e por quê
- Pelo menos uma skill ficou visivelmente melhor
- O usuário saiu com clareza sobre o que ainda pode melhorar
- Nenhuma mudança foi feita sem aprovação explícita
- Os dois paths (`.claude/` e `.agents/`) estão sincronizados

---

## Referência Rápida — Prefixos de Skills

| Prefixo | Quem usa / O que é |
|---------|-------------------|
| `geral` | Qualquer papel — sabatina, brainstorm, frontend, etc. |
| `gt` | Gestor de tráfego — campanhas, análise de mídia, otimização |
| `copy` | Copywriter — anúncios, briefings, scripts, conteúdo |
| `account` | Account — relacionamento, check-in, pesquisa de cliente |
| `designer` | Designer — layouts, identidade, mockups |
| `coord` | Coordenador — processos, equipe, reuniões |
| `v4mos` | Puxador: V4mos / V4mkt (Meta + Google agregados) |
| `google` | Puxador: Google Ads direto |
| `ga4` | Puxador: Google Analytics 4 |
| `meta` | Puxador: Meta Marketing API |
| `hubspot` | Puxador: HubSpot CRM |
| `kommo` | Puxador: Kommo CRM |
| `shopify` | Puxador: Shopify |
| `tray` | Puxador: Tray |
