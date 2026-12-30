# Preparação do Check-in — Conectenvios — 16/09/2026

**Modo recomendado:** SEM resultado global, com uma vitória real para destacar — há um usuário identificado com ativação e faturamento, mas ainda não há visão completa de primeiro envio, receita e origem por campanha.
**Período de mídia:** 09–15/09/2026
**Último check-in:** 09/09/2026

> Nota de dados: o GBrain estava indisponível para consulta direta (`pglite_busy`, `gbrain serve` ativo). Este pacote usa a KB local sincronizada, os documentos do cliente e a leitura ao vivo das contas de Meta/Google Ads. Não foram inventados dados de MQL, SQL, primeiro envio ou faturamento.

## 1. Diagnóstico executivo

- **Meta real:** gerar usuários confirmados, primeiro envio e receita; cadastro/conversão da plataforma é sinal intermediário.
- **Restrição dominante:** tracking pós-clique ainda não conecta origem → cadastro → login → primeiro envio → receita.
- **O que mudar:** sair da leitura de conversão reportada e validar a jornada por usuário.
- **Para o que mudar:** tomar decisões de mídia baseadas em ativação e faturamento.
- **Como causar a mudança:** fechar o incidente de Pontos, enviar a especificação técnica de eventos/UTMs e validar um lead de ponta a ponta.
- **Próxima restrição provável:** depois do tracking, será necessário medir e melhorar clique → cadastro → primeiro envio.

## 2. Métricas dos últimos 7 dias

### Resultado real de negócio para destacar

- **André Filipe da Silva Mesquita:** 6 envios realizados, com **R$ 211,54 de faturamento**.
- Esse é o principal resultado validado para abrir a conversa de negócio. A data exata e a origem/campanha ainda precisam ser confirmadas antes de atribuir o resultado à mídia.
- Leitura: a tese de que a mídia pode gerar usuários que efetivamente enviam recebeu um primeiro sinal positivo; ainda é uma amostra única, não motivo para escalar.

### Consolidado de mídia

| Fonte | Investimento | Impressões | Cliques | CTR calculado | CPC calculado | Conversões reportadas |
|---|---:|---:|---:|---:|---:|---:|
| Meta | R$ 164,99 | 14.552 | 261 | 1,79% | R$ 0,63 | Sistema: 2 leads; Pontos: 5 conversas; evento customizado Pontos: 13 |
| Google | R$ 268,72 | 6.137 | 226 | 3,68% | R$ 1,19 | PMax: 16,2; Search Pontos: 0 |
| **Total** | **R$ 433,71** | **20.689** | **487** | **2,35%** | **R$ 0,89** | Não somar entre plataformas |

### Meta Ads — `act_679195080975261`

| Frente | Investimento | Impressões | Cliques | CTR | CPC | Leitura principal |
|---|---:|---:|---:|---:|---:|---|
| Pontos | R$ 47,33 | 3.777 | 145 | 3,84% | R$ 0,33 | 5 conversas iniciadas; o tracking da LP/Pipefy segue para confirmação |
| Sistema | R$ 78,37 | 3.269 | 21 | 0,64% | R$ 3,73 | 2 leads reportados; ainda sem confirmação de ativação |
| Topo | R$ 39,29 | 7.506 | 95 | 1,27% | R$ 0,41 | Tráfego/engajamento; sem lead direto |

**Comparação com 02–08/09:** investimento caiu 8,9%, cliques caíram 16,9% e o CTR consolidado caiu de 1,98% para 1,79%. Sistema melhorou o CPL reportado de R$ 89,59 para R$ 39,19, mas a base real ainda precisa confirmar os leads.

### Google Ads — Customer ID `8633709621`

| Campanha | Status atual | Investimento | Impressões | Cliques | CTR | Conversões | CPA reportado |
|---|---|---:|---:|---:|---:|---:|---:|
| `[V4] [PMAX] [Sistema]` | ENABLED | R$ 203,57 | 5.918 | 209 | 3,53% | 16,2 | R$ 12,57 |
| `[Search] [Pontos] Envio de frete` | PAUSED | R$ 65,15 | 219 | 17 | 7,76% | 0 | — |

**Comparação com 02–08/09:** a PMax gastou 17,2% menos, manteve impressões praticamente estáveis, teve CTR menor (3,97% → 3,53%) e subiu de 7,1 para 16,2 conversões reportadas. Isso é eficiência de plataforma, não evidência de receita: não escalar antes de validar usuário, primeiro envio e faturamento.

### Dados de negócio que não estão disponíveis

- MQL, SQL e faturamento de setembro: a Growth Pack consultada em 14/09 termina em agosto.
- Usuários confirmados, primeiro envio e receita por campanha no período: não há exportação/rota de produção confirmada; existe o caso individual de André acima.
- Origem/UTM por lead: ainda não está persistida de forma confiável no sistema.

### Planilha de Pontos

[Planilha de Pontos — aba 2ª semana](https://docs.google.com/spreadsheets/d/1Rrm4Oc0ZH4k49bCPVpPYBrKG91aWaHXfYw7suRRLX8s/edit?gid=1880143531#gid=1880143531)

- Os registros destacados em vermelho são os leads da **V4**.
- Na faixa consultada, há 24 linhas vermelhas; antes de apresentar volume final, retirar o duplicado `A893-Wile Aquarismo` e o registro de teste `A888-Teste V4`.
- Usar a planilha para mostrar volume/origem de Pontos, sem chamar automaticamente cada linha de venda ou ativação.

## 3. Onde paramos em 09/09

O check-in identificou dois incidentes:

1. **Pontos:** leads da LP chegam como “desconhecidos”, sem a ordenação/etiqueta esperada; a quebra precisava ser isolada entre LP → n8n/V4 → rota → Pipefy/CRM.
2. **Sistema:** Google reportou 6 cadastros e apenas 2 usuários confirmados no Pipefy; o evento atual mede confirmação de e-mail, não uso da plataforma.

Foi combinado manter campanhas estáveis, investigar a integração com site/TI da Conectenvios, especificar os eventos e validar a jornada até primeiro envio/receita.

## 4. O que foi executado desde o último check-in

- **Otimização Meta:** anúncio `AD03 - quanto custaria seu ultimo envio?` pausado por consumir verba sem lead.
- **Otimização Google Pontos:** adicionada negativa `coleta de lixo` ao grupo `01- Águas Claras - Brasília`.
- **Otimização Google Sistema:** adicionadas negativas `ponto de coleta`, `frete grátis`, `trabalhe conosco`, `Mercado Livre`, `Shopee` e `Amazon` aos grupos de comparação de transportadoras e alto volume.
- **Acesso Meta:** acesso à Página foi resolvido e confirmado em 14/09; o bloqueio de acesso deixou de ser pendência.
- **Controle de verba:** não houve aumento de investimento; o congelamento continua respeitado.
- **Leitura de dados:** Meta/Google foram atualizados para 09–15/09; Growth Pack de setembro foi verificada e não possui coluna de setembro.

## 5. Pendências do check-in passado

| Pendência | Status para apresentar amanhã |
|---|---|
| Corrigir validação do estabelecimento e testar o caso `455 Loja 2` | **Pendente de evidência**; confirmar se a rota está corrigida e mostrar um teste válido |
| Diagnosticar Pontos ponta a ponta | **Não comprovado como concluído**; ainda é o incidente prioritário |
| Enviar especificação de tracking de Sistema à TI | Briefing criado em `docs/mensagem-ti-tracking-2026-09-09.md`; envio/alinhamento/implementação ainda não confirmados |
| Validar os 6 cadastros Google contra usuários, primeiro envio e receita | **Pendente**; não há base de produção disponível |
| Criar Search de cotação/envios/fretes | Não há evidência de campanha ativa com entrega; a `[Search] [Sistema]` aparece pausada e sem métricas |
| Não escalar antes do tracking | **Executado e vigente** |
| Aprovar/subir 4 criativos de remarketing | Acesso Meta liberado; aprovação e publicação ainda sem evidência |
| Agendar próximos 15 dias de social | **A confirmar com Bianca** |
| Gravar e enviar roteiros | **A confirmar com Gabi/Bianca** |

## 6. Pauta ROPRE para 45 minutos

### Ritual + — 2 min

“Nosso alvo é melhorar ativação e receita, não apenas gerar cadastro. Hoje temos mídia entregando conversões reportadas, mas ainda precisamos provar primeiro envio e faturamento. Posso seguir?”

### Onde paramos — 5 min

- Relembrar o incidente de Pontos.
- Separar o que foi feito pela V4 do que depende de site/TI/Conectenvios.
- Confirmar se houve teste real do caso alfanumérico e se um lead aparece corretamente no destino.

### Resultados — 8 min

- Abrir com o resultado real: André Filipe da Silva Mesquita fez 6 envios e gerou R$ 211,54.
- Apresentar o consolidado de R$ 433,71.
- Mostrar que PMax teve 16,2 conversões reportadas, mas isso não será chamado de venda.
- Mostrar Sistema Meta com 2 leads e Pontos Meta com 5 conversas, destacando a diferença entre evento de plataforma e dado de negócio.

### Objetivos — 5 min

- Reancorar o pivot: lead → MQL/SQL + primeiro envio + faturamento.
- Informar que MQL/SQL/faturamento de setembro não estão disponíveis na Growth Pack.
- Não prometer escala enquanto a restrição de mensuração permanecer.

### P+R — 18 min

1. Fechar a especificação: eventos, UTMs, identificador do usuário, timestamp, valor e critérios de aceite.
2. Definir grupo com V4 + fornecedor do site + tecnologia da Conectenvios.
3. Escolher um lead de teste de Pontos e um usuário de Sistema para acompanhar até o primeiro envio.
4. Definir se a Search Sistema será apenas preparada ou ativada após o tracking.

### Entregas — 2 min

- Otimizações executadas em Meta/Google.
- Acesso Meta resolvido.
- Briefing técnico disponível.
- Pendências sem evidência não devem ser apresentadas como concluídas.

### Combinados — 5 min

- **Vitor:** enviar a especificação técnica no grupo e apresentar o protocolo de teste.
- **Gabi/TI/site:** confirmar responsável, endpoint/rota e data do teste de Pontos.
- **Vitor + Gabi:** validar os 6 vs. 2 e acompanhar primeiro envio/receita dos novos usuários.
- **Bianca:** confirmar aprovação/publicação dos criativos e calendário social.
- **Gabi:** confirmar status dos roteiros.
- **Vitor/Bianca:** manter verba e campanhas sem escala até haver dado de ativação.

## 7. Ataques prováveis e resposta

### “A PMax trouxe 16 conversões. Por que vocês não escalam?”

“Porque 16,2 é conversão reportada pelo Google, não primeiro envio nem receita. A decisão correta é validar quantos desses usuários entraram, fizeram o primeiro envio e faturaram. Já temos um sinal real: André Filipe da Silva Mesquita fez 6 envios e faturou R$ 211,54. Agora precisamos identificar a origem e repetir esse padrão antes de escalar.”

### “Por que os leads de Pontos estão vindo como desconhecidos?”

“Identificamos um incidente entre LP, n8n/V4 e Pipefy/CRM. O próximo passo é um teste com payload, resposta da rota e card de destino. Assim entregamos a causa com evidência, em vez de só atribuir o problema a um lado.”

### “O que vocês fizeram nesta semana?”

“Pausamos o anúncio sem lead, adicionamos negativas de pesquisa para reduzir desperdício, mantivemos a verba congelada, atualizamos as métricas e resolvemos o acesso à Página do Meta. O que ainda não vou chamar de concluído é a validação de ativação e receita.”

### “Então estamos gastando sem saber o que funciona?”

“Estamos controlando o risco: a verba não aumentou e retiramos desperdício evidente. O limite atual não é falta de campanha; é não conseguir ligar a mídia ao primeiro envio. A prioridade é corrigir essa leitura antes de escalar.”

### “Quando teremos uma resposta concreta?”

“A resposta concreta de amanhã é o protocolo e o dono do teste técnico. Com um lead de teste passando pela jornada completa, conseguimos transformar a próxima leitura em usuário confirmado, primeiro envio e receita por origem.”

## 8. Frase de fechamento

“A mídia está entregando, mas o negócio ainda não consegue provar quais conversões viram envio e receita. O próximo ganho não vem de colocar mais verba; vem de fechar a mensuração e ativar quem já entrou.”
