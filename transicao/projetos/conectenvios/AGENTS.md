# Conectenvios

## ⚠️ REGRA CRÍTICA — Escrita do nome da marca (NUNCA violar)

O nome é **uma única palavra: `Conectenvios`** (caixa alta e baixa, só o primeiro "C" maiúsculo). Confirmado pela cliente 04/08/2026 via manual de marca oficial (`docs/brandbook.md`).

- **Proibido:** `Conect Envios` (com espaço), `ConectEnvios` (camelCase), `conectenvios` (tudo minúsculo).
- Vale para **tudo**: anúncios (headline/descrição/sitelink/callout/snippet), copy, LP, e-mail, script de vídeo, post social, nomes de campanha/ad group.
- Antes de publicar ou revisar qualquer peça ou campanha desse cliente, procurar por essas variantes erradas e corrigir.
- **Correção feita 04/08/2026:** 20 anúncios ativos no Google Ads tinham a variante errada — todos corrigidos via API. Ver `docs/brandbook.md` (cores, tipografia, personas institucionais, brandkey).

## Resumo
Plataforma SaaS de gestão de fretes (ConnectViews) + rede de pontos de coleta (LogPost). Dois produtos: **Pontos** (ponto de coleta físico — free com upgrade pago até R$ 5.997/mês) e **Varejo/Sistema** (e-commerce/logistas que enviam com desconto via plataforma). Momento atual (set/2026): mês 3 de 3 do Q3, fase de escala condicionada à qualidade da medição. Pivot formalizado em 08/07 — sai de "volume de leads" para "taxa lead→MQL + faturamento/CAC/LTV". Budget **congelado** desde 08/07 até a qualificação melhorar. O CRM próprio é interno da Conect e não terá acesso direto da V4; o rastreamento de origem por campanha está sendo construído agora.

## Recursos
Veja `links.md` para todos os links úteis (planilha de faturamento, workflow n8n, Meta Pixel).
- `docs/brandbook.md` — manual de marca oficial (cores, tipografia, personas institucionais)
- `docs/briefing-tech-integracao-pipefy.md` — briefing pro time de tech da V4 sobre a integração LP → Pipefy via rota da NimbusLab (10/08)

## Negócio
- **Produtos:** Pontos (LogPost, diferencial atendimento humanizado) | Varejo/Sistema (ConnectViews, cotação multi-transportadora)
- **Público Pontos:** Ativo (já é ponto de Shopee/ML/JT, converte) vs Passivo (aguarda volume, não avança) — focar Ativo. Terminologia: "hub logístico"
- **Público Varejo:** Logistas, sellers de e-commerce — **nunca** incluir Mercado Livre/Shopee/Amazon (sem integração, confirmado por Gabi 08/07)
- **Diferencial:** Atendimento humanizado + cotação múltiplas transportadoras + proatividade (contata cliente quando endereço desconhecido)
- **Produto em evolução (05/08):** WhatsApp virou API oficial com IA respondendo pelo FAQ, já fazendo cotação e rastreio de carga (nacional). Geração de etiqueta pelo WhatsApp em construção — a promessa é comprar etiqueta **sem precisar de cadastro**, o que ataca direto o root cause de fricção. Internacional entrou na plataforma em 05/08 (parcial, só alguns destinos). Fulfillment em SP disponível via parceiros para operações grandes.

## Operação
- **Budget:** R$ 2.000/mês, **CONGELADO desde 08/07/2026** — Daiane vetou aumento até taxa lead→MQL subir de 15% para 40-60%. O aumento Google R$10→R$20/dia também está "em pausa". Reavaliar apenas quando a qualificação melhorar de forma visível.
- **Estrutura Google Ads (28/07):** dentro de `[Search][Sistema]`, 2 ad groups via API — "Comparação de Transportadoras" (keywords Jadlog/Correios/J&T) e "Sistema — Cotação de Frete (Alto Volume)". LP: `fretebarato.conectenvios.com.br`. Pode citar nome de transportadora em copy de Sistema (sempre com qualificador de serviço), nunca em Pontos.
- **Dados reais MQL/SQL julho/2026** (`campanhas/mql-sql-julho/`): Sistema/Varejo 80 cadastros → 5 SQL (faturou/enviou) = **6,25%**, muito abaixo da meta 40-60%. 94% dos cadastros seguem em "Boas-Vindas" sem nenhum envio. Pontos: 50 negociações → 5 Ganho = **10%**; 74% já morreram no funil.
- **Métricas início de agosto (call 05/08):** CPL Sistema **subiu para ~R$36-38** (era R$22 no fim de julho); Pontos com CPL R$1,91 e volume/CTR melhorando, Google melhor que Meta. Gabi dá feedback qualitativo positivo: entrada menor, mas chegando gente que efetivamente posta — um cliente novo entrou já fazendo R$300 de envios de uma vez.
- **Faturamento Sistema:** meta é R$2.000/**semana** (corrigida ao vivo em 24/06). Jun/26 ~R$9.860. Jul/26 ~R$19.000 no mês. **Gabi revelou 08/07 que o mês fechou no vermelho** (não investigado a fundo).
- **Root cause dos inativos (refinado 21/07):** causa primária é fricção de cadastro (15+ campos incluindo endereço/gênero antes do painel; concorrentes pedem 2-5). Integração NuvemShop é causa secundária.
- **CAPI Meta ativo desde 22/06** — pixel `1492149955935763`, workflow n8n `pkPnR0D8GHid8trN`. Envia Purchase com faturamento real (aba SISTEMA da planilha).
- **Acesso à Página do Meta:** resolvido em 14/09/2026; a V4 pode operar a frente Meta.
- **Instagram (05/08):** conta ficou verificada e ganhou 2FA — o token vai para o celular do José. Bianca precisa avisar a Gabi antes de tentar logar, senão o acesso cai. Métricas puxadas pelo gerenciador ficam contaminadas com dados de anúncio.
- **Blocker de dados do Sistema — agora com fila explicada (05/08):** Gabi segue "cega" em produção/uso (só vê cadastro/assinatura). Motivo: a TI está com internacional + CRM próprio na frente e não vai parar para criar a rota externa do banco. **A V4 não terá acesso direto ao CRM próprio; pedir exportação estruturada ou outra visão de produção/uso fornecida pela Conect.**
- **WhatsApp/MTIC:** a situação da operação própria da Conect deve ser confirmada; a V4 não possui webhook próprio para essa frente.
- **Remarketing Google Sistema — em construção (05/08):** campanha `[Display][Sistema] Remarketing - Inativos` criada via API (PAUSED, R$10/dia) + ad group + Responsive Display Ad. **Bloqueio:** lista Customer Match criada mas vazia (falta upload manual de `campanhas/remarketing-google/upload-manual-google-ads.csv` pela interface) e a segmentação por essa lista trava via API (`CANNOT_TARGET_CUSTOMER_MATCH_USER_LIST` — exige aceite pela interface, sem contorno).
- **PMax Sistema:** ativa e monitorada. Na janela 07–13/09 reportou 14 conversões, mas o grupo de recursos está com força “Média” e o evento ainda não representa primeiro envio/receita; não escalar sem validação.
- **Roadmap Q3:** Julho = estruturação ✅ | Agosto = otimização ✅ | Setembro = escala condicionada ao tracking e à qualidade.
- **⚠️ Growth Pack com investimento Meta ERRADO (achado 05/08):** o pull automático (Windsor/Adveronix) mostra Investimento Meta de julho = R$164,21, mas o gasto real da conta foi **R$886,83**. Não confiar em budget/CPL da Growth Pack até corrigir a fonte. Investimento real jul por vertical: Google Sistema R$398,68 | Google Pontos R$400,20 | Meta Sistema R$160,04 | Meta Pontos R$501,03 | Meta não classificado R$225,76 (campanhas `[V4][TOPO]BASE` + `[V4][LEADS][COPA]31/03`, a confirmar o que são).

## Relacionamento
- **Contatos cliente:** Gabriela Mendes (líder operacional, data-driven) | Daiane Campos (criatividade + voz estratégica — cobra resultado com dados, propôs a aposta de remarketing) | José Carlos Vieira Junior/JC (sócio-fundador, meta varejo R$7.000/dia = 85 envios/dia) | Samuel (coordenador V4, satisfeito, foi quem provocou o pivot de métrica) | Diego (sócio/diretor, monitora receita, comunicação indireta via Samuel)
- Ver `mission-control/personas-call.md` para arquétipos completos e frases típicas por stakeholder.
- **Pendências críticas:** acrescentar primeiro envio aos dados semanais de quantidade/receita | implementar atribuição por campanha/UTM daqui para frente (histórico não recuperável) | validar caso alfanumérico do CRM em Pontos | lista de integrações pendentes | definição conjunta de MQL/SQL | margem de contribuição após base de envios. **Acesso à Página do Meta resolvido em 14/09/2026.**
- **Indicações (05/08):** Bianca está levando clientes de outros projetos para a Conectenvios (loja de roupa, equipamentos médicos). Gabi retribuiu oferecendo Fulfillment em SP para operações grandes. Canal de troca ativo, vale manter.

## Estratégia
- **Pivot Q3 (08/07):** de volume de leads para taxa lead→MQL (hoje 15%, meta 40-60%) e faturamento/CAC/LTV. CAC de referência R$200; se cliente ficar 10 meses, retorno é R$9.970.
- **Teses ativas:** persona "ativo" converte melhor (Shopee/ML/JT) | "hub logístico" > "ponto de coleta" | Google Search é canal certo pra Varejo | keywords de transportadora nomeada > genérico | remarketing pra base cadastrada > aquisição nova | simplificar cadastro destrava mais que só a integração NuvemShop
- Ver `mission-control/apostas-vivas.md` para a tabela completa com critério de morte e plano B de cada aposta.
- **Histórico resumido:** Jan/26 início contrato → Abr Meta iniciado → 13/05 check-in 1 → 27/05 CRO benchmark, Diego reclama (churn signal) → 10/06 Daiane cobra, pivot qualidade → 11/06 jornada Sistema (root cause integrações) → 22/06 jornada Pontos + CAPI ativo → 24/06 review Q2, nova métrica faturamento → **08/07 replanejamento Q3, budget congelado** → 22/07 check-in regular → 28/07 ad groups transportadora ativos → 04/08 correção de marca em 20 anúncios → 05/08 MQL/SQL real + build de remarketing/PMax → 09/09 tracking e atribuição viram restrição dominante → 13/09 otimização de negativas/anúncio → 14/09 Growth Pack sem dados de setembro e acesso Meta resolvido.

## Notas Importantes
- **Samuel satisfeito, risco de churn baixo** — pressão de Gabi/Daiane é operacional, não da diretoria.
- **Não aumentar budget sem aprovação explícita** — trava ativa desde 08/07.
- **Pontos: problema é qualidade, não volume** (550%+ acima da meta de volume).
- **Nunca incluir ML/Shopee/Amazon** em ICP/copy de Sistema (sem integração — só Pontos pode atender esses marketplaces).
- **Daiane deve ser tratada como voz de decisão estratégica**, não só de criação.
- **O gargalo do Sistema é do produto, não da mídia.** 94% dos cadastros nunca enviam. Antes de propor mais verba ou mais campanha, a conversa honesta é sobre cadastro e ativação. A cotação/etiqueta por WhatsApp sem cadastro é a maior chance de destravar isso em 2026.

## Quando trabalhar com este cliente
- Leia `mission-control/okr-quarter.md`, `combinados.md` e `historico-checkins.md` antes de qualquer proposta de mídia ou budget.
- **Antes de propor qualquer aumento de verba, confirme se o budget freeze (desde 08/07) foi liberado** — é o erro mais fácil de cometer com esse cliente.
- Se falar de inativos: root cause primária é fricção de cadastro, secundária é integrações (NuvemShop #1).
- Se compartilhar link útil durante a conversa, pergunte se quer adicionar a `links.md`.
