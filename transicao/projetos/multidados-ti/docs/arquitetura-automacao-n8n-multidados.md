# Multidados TI — Arquitetura de Qualidade e Visibilidade de Dados (n8n)

> **Autor:** Aria (@architect) · **Data:** 28/07/2026 · **Status:** Proposta de design — NÃO implementada
> **Escopo:** automações n8n do cliente Multidados TI (instância `n8n-n8n.xoavmo.easypanel.host`)
> **Fase:** design. Nada aqui deve ser executado antes de validação do Vitor.

---

## 0. Resumo em uma página

Hoje existem **três portas de entrada de lead escrevendo na mesma aba da mesma planilha**, com formatos diferentes. Isso não gera erro visível — gera **célula vazia e linha repetida**, que é a pior classe de problema de dado: não aparece, mas envenena todo número que você reporta.

Ao mesmo tempo, a automação **calcula** dados valiosos (lead qualificado ou não, motivo, se é decisor) e **joga fora** — nenhum desses cálculos vira relatório. Você paga o custo de gerar o dado e não colhe o benefício.

A recomendação é contra-intuitiva de propósito: **não comece consertando. Comece medindo.** A primeira automação a construir é um painel só de leitura, que não toca em nada do que já funciona e que vai te mostrar o tamanho real do estrago antes de você mexer em fluxo ativo.

**Prioridade #1: Opção B (Painel de Leads) — risco quase zero, entrega visibilidade em uma semana e serve de diagnóstico para as demais.**

**Exceção de urgência:** existe uma suspeita de conversão duplicada no Meta que, se confirmada, custa dinheiro de mídia agora. É uma verificação de 10 minutos e vem antes de tudo (seção 4).

---

## 1. Mapa do que existe hoje

### 1.1 Os cinco workflows

| # | Workflow | ID | Estado | Papel real |
|---|---|---|---|---|
| 1 | Multidados \| Novo Lead LP → Planilha + Google Chat | `HalBoCF80TZltf5K` | ATIVO, 15 nodes | O fluxo bom e atual. Duas entradas: lead da LP + mudança de etapa no CRM |
| 2 | Multidados \| Leadlinks → Planilha + Chat + Meta CAPI | `JwQNJeSOs6T7JLhp` | ATIVO, 6 nodes | Segunda porta de entrada, formato reduzido |
| 3 | Multidados \| Novo Lead LP → Planilha + Google Chat | `PZ5xSZhiPqqr6XJN` | ATIVO, 4 nodes | **Cópia velha do #1.** Nunca foi desligada |
| 4 | Multidados \| RD Station → Meta CAPI | `9T3YrTRxV66WT6NS` | ATIVO, 5 nodes | Manda estágio de funil pro Meta. Não escreve em planilha nenhuma |
| 5 | Multidados — Dashboard Google Ads | `YNr58XeJr1H8kFbn` | INATIVO, 4 nodes | Rascunho abandonado |

### 1.2 Onde tudo desemboca

Planilha **"Backup - Multidados"** (`18lz1YbQflBIIU4MgyAm7PFDy7ZsFFySDZ17NUb9wKfk`), aba `gid 755742761`.
Colunas: Nome, Email, Telefone, Quantas_Licencas_Usuarios, Utm_Source, UTM_Campaign, UTM_Id, UTM_Term, **Cargo, Segmento, Data** (essas três recém-adicionadas).

Aba legada `Leads - https://multidadosti.com.br/`: **morta, confirmada pelo usuário, não tocar.**

### 1.3 Divergência entre a documentação e a realidade — corrigir a KB

O `CLAUDE.md` do cliente afirma, na entrada de 14/07:

> "Tudo consolidado num único workflow n8n (`HalBoCF80TZltf5K`) em vez de workflows separados."

**Isso não é verdade hoje.** Os workflows #2 e #3 continuam ativos e continuam escrevendo na mesma aba. A intenção era consolidar; a consolidação não terminou — só o workflow novo foi criado, os velhos não foram desligados.

Essa linha da KB precisa ser corrigida **antes** de qualquer outra coisa, porque toda análise futura (sua ou de um agente) parte dela como verdade e vai errar o diagnóstico.

---

## 2. Diagnóstico de qualidade de dado

### 2.1 Sim, três workflows na mesma aba é um problema real

Não é preciosismo de arquiteto. São seis efeitos concretos, do mais barato ao mais caro:

**(a) Coluna fantasma — leads legítimos parecendo lixo**
Um lead que entra pelo #2 (Leadlinks) ou #3 (cópia velha) chega **sem** Cargo, sem Segmento, sem StatusLead, sem EhDecisor, sem Data. Numa planilha, campo que não veio não vira erro — vira célula em branco.

Consequência prática: quando você contar "leads qualificados do mês", o **denominador está certo** (todos os leads entraram) e o **numerador está errado** (só os que passaram pelo #1 têm status). O lead da Raiane Bispo, se tiver entrado pela porta errada, aparece no meio da planilha idêntico a um lead ruim.

Isso enviesa exatamente a métrica que é o KR-chave do seu Q3: **Lead→MQL de 19%.** Você pode estar reportando qualificação pior do que a real, ou melhor — não dá pra saber a direção do erro sem medir.

**(b) Linha duplicada silenciosa**
O #1 grava com `appendOrUpdate` casando por Email — ou seja, "se já existe esse email, atualiza a linha; senão cria". Os #2 e #3 gravam com `append` puro — "sempre cria linha nova".

Misturar os dois modos na mesma aba produz duplicata dos dois lados:
- Se o #3 gravou primeiro com o email em formato diferente (com espaço, maiúscula, ou o campo com nome divergente), o #1 **não acha o match** e cria uma segunda linha do mesmo lead.
- Se o #1 gravou e depois o mesmo lead vem pelo Leadlinks (#2, que é append), sobra uma linha extra, com menos campos, que parece um lead novo na contagem.

Duplicata infla o volume de leads e desinfla o CPL que você reporta ao cliente. Com 40–60 leads/mês, **duas ou três duplicatas já mexem no número que vai pro check-in.**

**(c) Falha silenciosa no #2**
O workflow #2 está com `continueOnFail = true` no node do Sheets. Tradução: se a escrita na planilha falhar (cota do Google, planilha travada, aba renomeada), **o n8n não reclama, não avisa e segue em frente.** O lead simplesmente não existe. Você nunca fica sabendo.

**(d) Mapeamento por posição de coluna**
As colunas Cargo, Segmento e Data foram adicionadas recentemente. Se algum dos três nodes de Sheets mapeia por *posição* em vez de por *nome do cabeçalho*, o dado começa a cair na coluna errada a partir da adição. Precisa ser verificado nos três — é o tipo de erro que produz planilha "quase certa", que é pior que planilha quebrada.

**(e) Regra de qualificação escrita à mão dentro do node**
As regras de StatusLead (segmento = "Outro" → desqualificado; ≤5 funcionários → desqualificado; ≤10 → borderline) e de EhDecisor (cargo contém CEO/Proprietário/Diretor) estão **escritas dentro do código do node** do #1 — e não existem nos #2 e #3.

Dois problemas: primeiro, cada mudança de critério exige mexer no fluxo ativo. Segundo, e mais grave: quando o Neto pedir para afinar a régua de MQL (ele já sinalizou "MQL = é incorporadora confirmada; SQL = 5+ licenças"), você vai ter que mudar isso em lugares diferentes e vai esquecer um.

**(f) O `IF Qualificado?` que não vai a lugar nenhum**
O branch existe, é calculado a cada lead e não está conectado a saída nenhuma. Não custa nada rodando, mas é o sintoma visível do problema central desta análise: **você calcula qualificação e não faz nada com ela.**

### 2.2 O que fazer: consolidar ou alinhar?

Recomendação: **alinhar primeiro, consolidar depois** — e nunca deletar, só desativar.

| Caminho | Prós | Contras | Veredito |
|---|---|---|---|
| Consolidar tudo num sub-workflow único agora | Solução definitiva, uma regra só | Mexe em três fluxos ativos ao mesmo tempo, com o de conversão offline (que acabou de ficar pronto) no meio. Se quebrar, quebra Meta CAPI e Google Ads junto | ❌ Risco desproporcional pro seu tempo disponível |
| Alinhar campos + desligar a cópia velha | Reversível, incremental, cada passo testável isoladamente | Não resolve a duplicação de lógica de qualificação | ✅ **Recomendado** |
| Não fazer nada | Zero risco de quebrar | O número que vai pro check-in de renovação (ago/set) continua não confiável | ❌ |

Sequência de baixo risco:

1. **Descobrir qual webhook a LP chama de verdade.** Enviar um lead de teste pelo formulário real e ver qual workflow registra execução. Isso responde se o #3 é lixo inofensivo ou se é ele que está recebendo tudo.
2. **Desativar o #3** (não deletar — desativar é um clique e reversível).
3. **Alinhar o #2 ao #1:** mesmas colunas, preenchendo com `n/d` (nunca vazio) o que a Leadlinks não manda. Vazio é ambíguo; `n/d` é informação.
4. **Adicionar duas colunas novas à direita** (adicionar à direita nunca quebra nada que existe):
   - `Origem_Registro` — LP / Leadlinks / RD Station. Você passa a saber por qual porta cada lead entrou.
   - `ID_Lead` — o email em minúscula e sem espaço. É a chave que faz o `appendOrUpdate` funcionar de verdade.
5. **Trocar o `continueOnFail` do #2** por um caminho de erro que avisa no Google Chat.

---

## 3. Gaps de visibilidade — o dado que existe e morre

Esta é a parte que interessa mais ao negócio. Você já **paga** por esses dados (eles são calculados a cada lead). Só não colhe.

| Dado | Existe? | Onde está hoje | Por que importa |
|---|---|---|---|
| **Motivo da desqualificação** | Sim, calculado | Só na cabeça do node. Nunca gravado | **O mais valioso da lista.** Se o motivo #1 é "Segmento = Outro", o problema é público/keyword errada. Se é "≤5 funcionários", é porte/oferta errada. **São dois ajustes de mídia opostos** e hoje você escolhe no escuro, gastando R$5k/mês |
| **StatusLead agregado** | Sim, calculado | Nunca somado | Você não consegue responder "de 60 leads em julho, quantos eram qualificados" sem contar na mão |
| **% de decisores (EhDecisor)** | Sim, calculado | Só vira ⭐ na notificação do Chat | É termômetro direto de criativo e público. Subiu = a comunicação está atraindo quem decide. Nunca foi olhado ao longo do tempo |
| **Cargo × Segmento × Status × Campanha** | Sim, colunas existem | Planilha crua, sem nenhuma dinâmica | Responde "qual campanha traz decisor de incorporadora" — que é a única pergunta de mídia que importa nesta conta |
| **Visão unificada das 3 origens** | Não | LP e Leadlinks na planilha, RD Station em lugar nenhum | "Quantos leads eu tive" tem três respostas diferentes hoje |
| **Tempo até a primeira resposta da Rosângela** | Não | — | A promessa é 15 minutos. Ninguém mede. É um dado forte pro check-in |
| **Tempo em cada etapa do funil** | **Passa pelo n8n e é descartado** | O webhook `deal.stage_changed` atravessa o fluxo e o dado é jogado fora | Este é o achado central. Ver 3.1 |

### 3.1 O dado mais caro que você está jogando fora

O gatilho 2 do workflow #1 recebe, do CRM, **toda mudança de etapa de negócio**. Ele usa esse evento para disparar Meta CAPI e Google Ads — e depois **descarta o evento**.

Esse evento contém, de graça, o funil inteiro da Multidados: quem entrou, quando mudou de etapa, para qual etapa, quanto tempo levou.

Guardar isso numa aba resolve, de uma vez:
- **MQL/SQL sem exportar nada à mão do CRM** — hoje é planilha "Relatório Funil/Origem/Etapas" exportada manualmente.
- **O preenchimento manual do Growth Pack** — sua dor recorrente, e não só nesta conta.
- **A conversa mais difícil que você tem com o Neto.** O `benchmark-arquitetura-de-receita-b2b.md` (13/07) concluiu que o gargalo é fechamento comercial, não geração de lead — MQL→SQL de 83–87% e zero venda no Q2. Mas você afirma isso **sem número de tempo por etapa**. Com essa aba, em 30 dias você chega no check-in de renovação dizendo "o negócio fica parado 22 dias na etapa X" em vez de "acho que o gargalo é comercial".

Com a renovação em agosto/setembro, esse é o dado que muda o tom da conversa.

---

## 4. URGENTE — verificar antes de tudo: conversão duplicada no Meta

**Status: hipótese não confirmada. Verificação de ~10 minutos.**

Dois workflows diferentes disparam Meta CAPI: o #1 (lead da LP) e o #2 (lead da Leadlinks). São a mesma pessoa entrando por caminhos diferentes.

Se ambos disparam para o mesmo pixel **sem um `event_id` compartilhado** (o identificador que o Meta usa para perceber que dois eventos são o mesmo), o Meta conta **duas conversões para um lead**.

Se isso estiver acontecendo:
- o CPL que você reporta ao cliente está artificialmente pela metade;
- e, pior, o algoritmo do Meta está aprendendo com evento inventado — otimizando para o público errado, com o dinheiro do cliente.

**Como verificar:** Gerenciador de Eventos do Meta → pixel `2526379780883699` → aba de eventos → procurar indicação de eventos duplicados / deduplicação nos eventos `Lead`. Comparar a contagem de `Lead` no Meta com a contagem de linhas da planilha no mesmo período. Se o Meta mostrar mais eventos que leads reais, está confirmado.

**Correção (se confirmado):** usar o mesmo `event_id` nos dois pontos de disparo — o `ID_Lead` proposto na seção 2.2 serve exatamente para isso. Esforço pequeno, impacto financeiro imediato.

**Nota relacionada, mesma família de risco:** a KB registra que o refresh token do Google Ads expira em ~7 dias se o app OAuth estiver em modo "Teste". Hoje, se ele expirar, **a automação para em silêncio.** Um alerta no Google Chat quando o node do Google Ads falhar é um node só — vale incluir junto do item (5) da seção 2.2.

---

## 5. As três propostas

### Opção A — Higiene de entrada

**O que resolve:** duplicata, campo vazio, falha silenciosa. Todos os itens da seção 2.2.

**O que é:** desligar a cópia velha, alinhar os campos do Leadlinks, adicionar `Origem_Registro` e `ID_Lead`, trocar o `continueOnFail` por alerta.

| | |
|---|---|
| **Esforço** | Pequeno |
| **Risco** | Médio-baixo — mexe em fluxo ativo |
| **Mitigação obrigatória** | Antes de editar qualquer workflow: duplicar como cópia inativa (backup de um clique). Depois de editar: enviar lead de teste pelo formulário real e conferir a linha na planilha. Nunca deletar workflow — só desativar |
| **Compatibilidade** | Preservada: só adiciona coluna à direita, nunca renomeia nem move coluna existente. As linhas históricas continuam legíveis (`Origem_Registro` fica vazio nelas, o que já é a informação "veio de antes da mudança") |

### Opção B — Painel de Leads (só leitura) ⭐ recomendada primeiro

**O que resolve:** todos os gaps de visibilidade da seção 3, exceto o funil por etapa.

**O que é:** um workflow **novo e independente**, agendado (ex.: 8h em dias úteis), que **lê** a aba de leads, calcula os agregados e escreve numa aba nova `Painel` + manda um resumo no Google Chat.

Conteúdo do resumo:
- leads no período, quebrados por `Origem_Registro`;
- distribuição de StatusLead (✅ / ⚠️ / 🔴) **com o motivo da desqualificação** — o dado mais valioso da seção 3;
- % de leads com EhDecisor = sim;
- top 3 `UTM_Campaign` **por lead qualificado**, não por lead bruto — é esse ranking que muda decisão de mídia;
- **alerta de saúde de dado:** quantas linhas estão com Cargo/Segmento/StatusLead vazios, e quantos emails aparecem repetidos.

Esse último item é o pulo do gato: **o painel mede o tamanho do problema que a Opção A vai consertar.** Você deixa de decidir por intuição e passa a saber quantas linhas estão furadas.

| | |
|---|---|
| **Esforço** | Pequeno / médio |
| **Risco** | **Quase zero** — não toca em nenhum workflow existente. Só lê |
| **Reversível** | Totalmente. Desativar o workflow e apagar a aba `Painel` volta ao estado atual |
| **Compatibilidade** | Total. Escreve só em aba nova |

### Opção C — Espelho do funil

**O que resolve:** MQL/SQL automático, tempo por etapa, tempo de primeira resposta, Growth Pack sem digitação.

**O que é:** adicionar um node de Sheets no gatilho 2 do workflow #1, gravando numa aba nova `Etapas`: data/hora, id do negócio, email, etapa anterior, etapa nova, tem gclid (sim/não), origem.

**Regra de arquitetura não-negociável:** esse node entra **em paralelo**, nunca antes do Meta CAPI nem do Google Ads na sequência. Se a escrita na planilha falhar, a conversão tem que sair do mesmo jeito. Registro não pode derrubar receita.

| | |
|---|---|
| **Esforço** | Médio |
| **Risco** | Médio-baixo — adiciona node em fluxo ativo e crítico (é o fluxo de conversão offline que acabou de ficar pronto em 14–16/07) |
| **Dependência** | Faz mais sentido depois da Opção A: cruzar etapa com lead só vale se a identidade do lead (`ID_Lead`) for confiável |
| **Compatibilidade** | Preservada — aba nova, node em paralelo |

---

## 6. Prioridade recomendada

```
        VERIFICAR (10 min)              ①  Meta duplicado (seção 4)
                 ↓
        MEDIR (não quebra nada)         ②  Opção B — Painel
                 ↓
        CORRIGIR (com número na mão)    ③  Opção A — Higiene
                 ↓
        AMPLIAR (quando estável)        ④  Opção C — Espelho do funil
```

**① Verificação do Meta duplicado — hoje.** Dez minutos, e se estiver confirmado é dinheiro de mídia sendo queimado agora, com a renovação em agosto.

**② Opção B (Painel) — primeira coisa a construir.** Três razões:
- é a única que **não pode quebrar nada** — só lê;
- entrega valor visível já na primeira semana (o resumo cai no Chat, você não precisa lembrar de abrir nada);
- **é o instrumento de medição da Opção A.** Medir antes de operar. Você vai saber exatamente quantas linhas duplicadas e quantos campos vazios existem antes de mexer em fluxo ativo.

**③ Opção A (Higiene) — depois, com o número em mãos.** Começar pelo passo mais barato e mais reversível: descobrir qual webhook a LP chama e desativar o #3. Um clique, reversível com outro clique. Os demais passos (alinhar Leadlinks, colunas novas, alerta de falha) vêm em seguida, um de cada vez, cada um com lead de teste.

**④ Opção C (Espelho do funil) — quando A estiver rodando estável.** É o de maior impacto de negócio, e por isso mesmo é o que mais merece ser feito com a base já limpa. Se rodar 30 dias antes do check-in de renovação, você chega na conversa com o Neto com tempo médio por etapa — que é a evidência que falta hoje para sustentar a tese de que o gargalo é comercial.

### Por que não o contrário

A tentação natural é começar consertando (Opção A), porque o problema de dado incomoda. Duas razões para não:

1. Você tem 7 clientes e pouco tempo de manutenção. **Mexer primeiro no que pode quebrar é caro** — se o Meta CAPI ou o Google Ads pararem no meio de julho, você perde dias de conversão offline que acabou de levar duas semanas para construir.
2. Sem o painel, você não sabe se o problema é de 2 linhas ou de 40. **Pode ser que a Opção A nem seja prioritária** — e você só descobre isso medindo.

---

## 7. Riscos e limites desta análise

- **Não confirmado:** qual webhook a LP realmente chama hoje (#1 ou #3). Tudo na Opção A depende dessa resposta. Teste de 5 minutos.
- **Não confirmado:** se os nodes de Sheets mapeiam por nome de coluna ou por posição.
- **Não confirmado:** se o Meta CAPI dos workflows #1 e #2 aponta para o mesmo pixel e se compartilha `event_id`. É hipótese, tratada como tal na seção 4.
- **Fora de escopo:** a aba legada `Leads - https://multidadosti.com.br/`, morta e confirmada pelo usuário.
- **Fora de escopo:** o workflow #5 (Dashboard Google Ads, inativo). Se a Opção B for adiante, ele vira redundante — sugestão é deixar inativo e revisitar depois, não deletar.
- **Segurança:** há um `.env` com credenciais (Meta CAPI, GA4, Google Ads OAuth) dentro da pasta do cliente. Confirmar que está coberto pelo `.gitignore` — a pasta `squads/` está, mas vale checar já que o arquivo carrega token de produção. Nenhuma credencial deve ser copiada para nodes do n8n em texto aberto quando existe cofre de credenciais na própria plataforma.

---

## 8. Decisões tomadas sem consultar o usuário

`[AUTO-DECISION]` Consolidar tudo em sub-workflow único agora? → **Não** (reason: mexeria simultaneamente em três fluxos ativos, incluindo o de conversão offline recém-construído; risco desproporcional ao tempo de manutenção disponível de um gestor com 7 contas).

`[AUTO-DECISION]` Ordem: consertar antes ou medir antes? → **Medir antes** (reason: a opção de leitura tem risco quase nulo e produz o número que dimensiona o conserto; evita mexer em produção por intuição).

`[AUTO-DECISION]` Deletar os workflows #3 e #5? → **Não, apenas desativar** (reason: desativar é reversível com um clique e preserva o histórico de execuções para auditoria).

`[AUTO-DECISION]` Onde gravar os agregados — planilha nova ou aba nova? → **Aba nova na mesma planilha** (reason: mantém o dado onde o usuário já olha, não cria mais uma fonte fragmentada — que é exatamente a dor declarada dele).

`[AUTO-DECISION]` Tratar a divergência entre a KB e a realidade dos workflows? → **Sim, corrigir a KB antes de tudo** (reason: Artigo IV, sem invenção — documento errado propaga diagnóstico errado para toda sessão futura).

---

*— Aria, arquitetando o futuro 🏗️*
