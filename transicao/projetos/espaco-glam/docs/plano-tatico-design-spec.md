# Design Spec — Plano Tático Espaço Glam (HTML)

Gerado por Uma (@ux-design-expert). Para ser revisado pelo agente de design que está construindo o HTML.

## Objetivo

Transformar o plano tático de início de tráfego (9 slides, cards por plataforma) em uma página HTML única scrollável, premium, com identidade V4.

## Referência visual

- Estilo: dark premium / institucional V4
- Fonte de referência de outro cliente: LP Conectenvios (futurista dark)
- Brandbook base: `bases/cerebro-pessoal/clientes/.claude/skills/_shared/brandbook-v4.md`

## Tokens de Design

```css
/* Fundo */
--background:    #0a0a0a;
--surface:       #1a1a1a;
--surface-card:  #262626;

/* Accent V4 Red */
--accent:        #e50914;
--accent-dark:   #b20710;
--accent-glow:   #e5091430;

/* Texto */
--text-primary:  #ffffff;
--text-muted:    #b3b3b3;

/* Status */
--green:         #52cc5a;
--yellow:        #ffc02a;

/* Tipografia */
font-family: 'Montserrat', sans-serif;
/* Google Fonts: https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700;800&display=swap */

H1: Montserrat 700 / 72px
H2: Montserrat 700 / 40px
H3: Montserrat 600 / 22px
Body: Montserrat 400 / 16px / line-height 1.6
```

## Estrutura de Sections

| # | Section | Componente | Notas |
|---|---|---|---|
| 1 | Capa (Hero) | Fundo preto, titulo grande, subtitulo, badge V4 vermelho | "Plano Tatico — Espaco Glam × V4" |
| 2 | Contexto | Tabela 2 colunas: Hoje vs Meta | Bordas accent vermelho |
| 3 | Cards Plataformas | Grid 2×3 (ou 3+2) de cards | Cada card: icone plataforma, objetivo, como fazer, referencia Galli, budget |
| 4 | Cronograma | Timeline horizontal 3 fases (Mes 1 / 2 / 3) | Dots e linha vermelha |
| 5 | Proximos Passos | Lista numerada | CTA final |

## Cards de Plataforma (conteudo)

### Card 1 — Meta Ads
- Objetivo: Geracao de desejo + leads qualificados
- Publico: Mulheres 35-55, classe A, Porto Alegre e regiao
- Formato: Criativo de peca isolada + preco, sem "compre agora"
- Referencia Galli: Retail simples derrubou CAC de R$12 para R$4
- Budget: R$1.000/mes

### Card 2 — Google Ads
- Objetivo: Capturar intencao de compra
- Formato: Search — "boutique porto alegre", "moda feminina luxo poa"
- Google Meu Negocio otimizado
- Referencia Galli: Google captura intencao, Meta gera desejo — papeis diferentes
- Budget: R$500/mes

### Card 3 — Remarketing / YouTube
- Objetivo: Perseguicao de branding pos-anuncio
- Formato: Video curto 15-30s (look book, Fran apresenta peca)
- Segmentacao: Quem interagiu no Instagram mas nao converteu
- Referencia Galli: Reativados converteram 41,7% vs 18,2% de leads novos
- Budget: Incluido no Meta (Audience Network)

### Card 4 — Instagram Organico
- Objetivo: Credibilidade quando o lead cair no perfil
- Acoes: Feed visual padronizado, consultoria visivel nos stories, linha editorial consistente
- Referencia Galli: Organico precisa continuar o trabalho do anuncio — anuncio gera intencao, Instagram fecha confianca

### Card 5 — Comunidade / CRM (Garotas GL)
- Objetivo: Ativar base existente (28 clientes fieis)
- Acoes: Regua de reativacao (60+ dias sem comprar), depoimentos como conteudo organico
- Referencia Galli: Bot de reativacao 3 mensagens gerou +R$2-5k sem aumentar budget de midia

## Cronograma

| Mes 1 | Mes 2 | Mes 3 |
|---|---|---|
| Estruturacao + criativos | Meta + Google no ar | Escalar o que converteu |
| LP e Google Meu Negocio | Primeiros leads rastreados | Remarketing + Garotas GL ativado |
| Feed padronizado | Ajuste de segmentacao | Meta semanal de faturamento |

## Proximos Passos

1. Aprovacao dos criativos (3 pecas para Meta)
2. Acesso a conta de anuncios (Meta Business + Google Ads)
3. Definir LP ou WhatsApp como destino dos anuncios
4. Data de go-live: semana [X]

## Regras tecnicas (brandbook V4)

- Nenhum framework externo — CSS inline + variaveis CSS nativas
- Importar Montserrat via Google Fonts
- Arquivo unico: `espaco-glam-plano-tatico.html`
- Deve funcionar offline (sem dependencias remotas alem da font)
- Compativel com impressao em PDF (sem animacoes que quebrem o print)
