# Design Handoff — Som Auto

> Especificação visual e funcional dos artefatos de kickoff da Som Auto. Documento criado a partir da implementação atual de `kickoff-deck.html` e `relatorio-cliente.html`, para orientar manutenção, revisão e futuras evoluções.

## 1. Visão geral

Os artefatos têm dois contextos complementares:

1. **Kickoff Deck:** ferramenta interativa para conduzir a reunião. O Account revisa análise interna, alterna para Modo Cliente, registra confirmado/ajustar/lacuna e exporta as decisões.
2. **Relatório Cliente:** documento estático, positivo e consultivo, otimizado para impressão em A4 e envio ao cliente.

Princípios de design:

- Clareza antes de densidade.
- Informação interna sempre separada da camada compartilhável.
- Conteúdo cliente-facing em linguagem diplomática e orientada a próximos passos.
- Estados de reunião visíveis sem depender apenas de cor.
- Impressão limpa, sem controles de interface no relatório.

## 2. Sistema visual

### Tokens atuais do Kickoff Deck

| Token | Valor | Uso |
|---|---|---|
| `color-bg` | `#FAFAFA` | Fundo geral |
| `color-surface` | `#FFFFFF` | Cards e blocos |
| `color-subtle` | `#F4F4F4` | Superfícies secundárias |
| `color-ink-1` | `#0A0A0A` | Títulos e texto principal |
| `color-ink-2` | `#525252` | Texto secundário |
| `color-ink-3` | `#A3A3A3` | Metadados e placeholders |
| `color-line` | `#E7E7E7` | Bordas padrão |
| `color-accent` | `#FF5A1F` | CTA e navegação ativa |
| `color-ok` | `#16A34A` | Estado confirmado/factível |
| `color-warn` | `#D97706` | Estado ajustar/otimista |
| `color-danger` | `#DC2626` | Estado lacuna/atenção |
| `spacing-1` a `spacing-10` | `4px` a `128px` | Escala de espaçamento |
| `radius-default` | `6px` | Cards e controles |
| `radius-pill` | `999px` | Chips e tags |
| `motion-default` | `180ms ease` | Hover e estados |

### Tokens atuais do Relatório Cliente

| Token | Valor | Uso |
|---|---|---|
| `color-ink` | `#0A0A0A` | Texto principal |
| `color-muted` | `#5F6368` | Notas e metadados |
| `color-line` | `#E5E7EB` | Bordas e divisórias |
| `color-soft` | `#F7F7F5` | Cards e painéis suaves |
| `color-brand` | `#CC2200` | Acento V4 e títulos de seção |
| `color-success` | `#15803D` | Aprendizados e sinal positivo |
| `color-warning` | `#B45309` | Informações a confirmar |
| `font-family` | `Inter, system-ui, sans-serif` | Todo o documento |
| `page-size` | `210mm × 297mm` | Tela e impressão A4 |

### Recomendação de unificação

O deck usa `#FF5A1F` como acento e o relatório usa `#CC2200`. Para uma próxima versão, escolher um único acento de marca — recomendado: `#CC2200` — e atualizar o deck, mantendo os estados de sucesso, atenção e lacuna separados.

## 3. Kickoff Deck — componentes

| Componente | Variantes/props | Comportamento |
|---|---|---|
| Topbar | Marca, progresso, toggle de modo | Fixa no topo; progresso mostra blocos respondidos/total |
| Toggle de modo | `Account` / `Cliente` | Alterna `body[data-modo]`; persiste em `localStorage` |
| Navegação lateral | Seção ativa, contador | Aparece a partir de `1280px`; usa scroll suave e `aria-current` |
| Capa | Cliente, squad, account, vendas, data | CTA “Começar”; seta para baixo inicia a primeira seção |
| Cabeçalho de seção | Número, título, subtítulo | Sete seções do schema de handoff |
| Bloco | Título, conteúdo, alerta, factibilidade | Foco por teclado; conteúdo suporta `**negrito**` |
| Chip de factibilidade | Factível, otimista, atenção | Visível somente no Modo Account |
| Alerta interno | Texto técnico e red flags | Visível somente no Modo Account; nunca deve aparecer na camada cliente |
| Ações do bloco | Confirmado, ajustar, lacuna | Três estados mutuamente exclusivos; podem ser acionados por mouse ou teclas `1/2/3` |
| Nota de ajuste | Textarea | Abre apenas no estado Ajustar; salva automaticamente |
| Barra inferior | Contadores, limpar, exportar | Fixa no viewport; exporta `kickoff-resultado-som-auto.json` |

## 4. Estados e interações

| Elemento | Estado | Especificação |
|---|---|---|
| Bloco | Padrão | Fundo branco, borda neutra, sem marcador lateral |
| Bloco | Confirmado | Marcador lateral verde, tint verde suave e botão preenchido |
| Bloco | Ajustar | Marcador lateral âmbar, tint âmbar, botão preenchido e textarea revelada |
| Bloco | Lacuna | Marcador lateral vermelho, tint vermelho e botão preenchido |
| Botão | Hover | Aumenta contraste e mantém alvo de toque estável |
| Botão | Foco | `outline` visível com anel de foco de 3px |
| Modo Cliente | Ativo | Oculta chips de factibilidade e alertas internos |
| Modo Account | Ativo | Mostra análise interna e alertas para preparação |
| Dados inválidos | Erro | Substitui a interface por mensagem de erro legível |
| LocalStorage indisponível | Fallback | Continua funcionando em memória e registra aviso no console |

### Movimento

- Hover e transições de controles: `120ms–180ms`, curva `cubic-bezier(0.4, 0, 0.2, 1)`.
- Barra de progresso: `320ms`, mesma curva.
- Scroll de navegação e botão “Começar”: scroll suave.
- Abertura da nota de ajuste: até `220ms` em altura e `180ms` em opacidade.
- Com `prefers-reduced-motion: reduce`, animações e transições devem ser praticamente desativadas.

## 5. Relatório Cliente — componentes

| Componente | Especificação |
|---|---|
| Capa | Título grande, eyebrow em vermelho, subtítulo e metadados de squad/account/período |
| KPI card | Cinco cards na linha: faturamento, investimento, ROAS, transações e conversão; aceita “A confirmar” sem quebrar layout |
| Painel | Borda fina, padding de `5mm`, variante suave, vermelha ou verde |
| Citação | Fundo rosado, borda esquerda vermelha e texto em destaque |
| Tabela | Cabeçalho escuro, linhas com divisória e rodapé de total |
| Tag | Pill pequena para “dados localizados”, “em validação” ou “a confirmar” |
| Rodapé | Divisória, nome do documento e número da página/seção |
| Hint de impressão | Mensagem fixa por 5 segundos em tela; oculto na impressão |

## 6. Responsividade e impressão

### Kickoff Deck

| Breakpoint | Comportamento |
|---|---|
| `>1280px` | Navegação lateral fixa; conteúdo central com largura máxima de `840px` |
| `769px–1280px` | Navegação lateral oculta; topbar e barra inferior permanecem |
| `≤768px` | Blocos e cabeçalhos empilham; ações ficam abaixo do título; padding reduzido |
| Impressão | Topbar, navegação, ações e CTA são ocultados; blocos não devem quebrar no meio |

### Relatório Cliente

| Contexto | Comportamento |
|---|---|
| Tela | Página A4 centralizada com sombra e margem externa |
| Impressão | `@page { margin: 0; size: A4 }`; remove sombra, hint e elementos de UI |
| Conteúdo longo | Tabelas, cards e painéis usam `break-inside: avoid` |
| Texto extenso | Quebra natural de linha; não truncar conteúdo cliente-facing |
| Fonte indisponível | Usar fallback `system-ui`, preservando contraste e hierarquia |

## 7. Requisitos de conteúdo

- Títulos devem ser curtos o suficiente para duas linhas em mobile.
- O deck deve manter `titulo` e `conteudo` neutros e compartilháveis.
- `alertaInterno` pode conter análise técnica, mas nunca deve ser duplicado em `conteudo`.
- Valores ausentes devem aparecer como “A confirmar” no relatório e virar pergunta no kickoff.
- Números devem incluir período e fonte quando apresentados.
- Textos longos devem continuar legíveis; preferir dividir em blocos a condensar fonte importante.
- Se uma seção não tiver itens, mostrar estado vazio explícito e orientado à ação.

## 8. Acessibilidade

- Manter `lang="pt-BR"` nos dois documentos.
- Preservar hierarquia semântica de `h1` → `h2` → `h3`.
- Usar `aria-label` em navegação, progresso, toggle e grupos de ações.
- Manter `aria-current` na seção ativa e `aria-live` nos contadores do deck.
- Garantir foco visível em todos os controles e ordem de tabulação natural.
- Manter atalhos `1`, `2`, `3`, `E` e seta para baixo sem interferir em inputs/textareas.
- Não comunicar estado somente por cor: combinar borda lateral, botão, texto e ícone.
- Verificar contraste do vermelho, âmbar e verde sobre fundos claros em uma auditoria WCAG AA.
- No relatório impresso, garantir que tabelas tenham cabeçalho visual e que notas de fonte permaneçam próximas aos dados.

## 9. Checklist de evolução

- [ ] Unificar o token de acento entre deck e relatório.
- [ ] Testar o deck em 375px, 768px, 1280px e 1440px.
- [ ] Testar modo Account → Cliente antes de qualquer compartilhamento de tela.
- [ ] Testar exportação JSON com blocos confirmados, ajustados e em lacuna.
- [ ] Testar comportamento sem `localStorage` e com JSON inválido.
- [ ] Imprimir o relatório em PDF e verificar capa, tabelas, quebras e rodapés.
- [ ] Rodar auditoria de contraste e navegação por teclado antes de publicar.
