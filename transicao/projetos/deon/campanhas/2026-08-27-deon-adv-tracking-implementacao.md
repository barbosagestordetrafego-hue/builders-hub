# Implementacao de tracking - Deon

Data: 2026-08-27
Site: https://deonmateriaisparaconstrucao.com/
Container GTM: `GTM-KNBSHZLV`
GA4: `G-5GVSMDZYMQ`
Google Ads: `AW-822822297`
Label Google Ads WhatsApp: `_FzKCIOI5dsDEI_KzPEo`
Meta Pixel: `1376662426640614`

## Arquivos deste pacote

- `2026-08-27-deon-adv-core-tracking.html`: codigo para colar na tag HTML personalizado `[DEON ADV] Core - Tracking Site`.
- `2026-08-27-deon-adv-gtm-workspace-blueprint.json`: estrutura de tags, triggers, variaveis e parametros a criar no GTM.

## O que criar no GTM

1. Criar tag HTML personalizado `[DEON ADV] Core - Tracking Site`.
2. Colar o conteudo de `2026-08-27-deon-adv-core-tracking.html`.
3. Disparar em `All Pages`.
4. Criar trigger Custom Event `[DEON ADV] Evento - Site Real` com regex:

```text
^(whatsapp_click|phone_click|email_click|menu_click|store_interest|social_click|blog_post_click|outbound_click|scroll_depth|engaged_time|section_view)$
```

5. Criar tag GA4 `[DEON ADV] GA4 - Eventos Site Real`.
6. Measurement ID: `G-5GVSMDZYMQ`.
7. Event Name: `{{Event}}`.
8. Disparo: `[DEON ADV] Evento - Site Real`.
9. Criar as variaveis de Data Layer listadas no JSON.

## Conversoes pagas

Preparar, mas manter pausadas:

- `[DEON ADV] Google Ads - WhatsApp Lead`
  - Conversion ID: `822822297`
  - Label: `_FzKCIOI5dsDEI_KzPEo`
  - Trigger: `whatsapp_click`

- `[DEON ADV] Meta - Contact WhatsApp`
  - Pixel: `1376662426640614`
  - Evento: `Contact`
  - Usar `event_id` para deduplicacao futura com CAPI.

Motivo: o container atual ja possui Google Ads, Meta e eventos antigos de Lead/WhatsApp. Essas duas tags nao devem ser ativadas antes de comparar duplicidade.

## Eventos disparados

- `whatsapp_click`
- `phone_click`
- `email_click`
- `menu_click`
- `store_interest`
- `social_click`
- `blog_post_click`
- `outbound_click`
- `scroll_depth` em 50% e 90%
- `engaged_time` em 30s e 60s
- `section_view`

## Mapeamento urlgo.pro

| Rota | product_category |
|---|---|
| `/materiais-pvc` | `pvc` |
| `/material-pisos` | `pisos` |
| `/material-tintas` | `tintas` |
| `/material-ferramentas` | `ferramentas` |
| `/material-eletrico` | `material_eletrico` |
| `/material-louca-sanitaria` | `loucas_sanitarias` |
| `/material-tubos` | `tubos` |
| `/material-conexoes` | `conexoes` |
| `/material-portas-janelas` | `portas_janelas` |
| `/materiais-metais-sanitarios` | `metais_sanitarios` |
| `/materiais-itens-casa` | `itens_de_casa` |
| `/material-bruto` | `material_bruto` |
| `/vim-do-site-deon` | `geral` + `vendedor` |

Fallback: qualquer novo link `urlgo.pro` nao mapeado dispara `whatsapp_click` com `product_category = geral` e `whatsapp_type = urlgo_outro`.

## Validacao antes de publicar

- Abrir GTM Preview no container `GTM-KNBSHZLV`.
- Navegar pelo site com UTMs de teste.
- Clicar nos CTAs de WhatsApp por categoria.
- Confirmar no Preview que `whatsapp_click` carrega `tracking_id`, `session_id`, `event_id`, categoria, slug, UTMs first/last e IDs de clique.
- Confirmar `scroll_depth`, `engaged_time`, `menu_click`, `store_interest`, `phone_click`, `email_click`, `social_click`, `blog_post_click` e `outbound_click`.
- Conferir GA4 DebugView.
- So publicar depois de garantir que as tags antigas nao estao duplicando conversao de WhatsApp/Lead.

## Limites da fase 1

Nao criar agora `purchase`, `qualified_lead` ou `quote_request` com base em clique no site. A fase 2 deve ligar `tracking_id` e `event_id` ao MegaZap/Planilha de Vendas para devolver receita real para Google Ads e Meta.
