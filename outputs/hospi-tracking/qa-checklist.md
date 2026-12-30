# Hospi - Checklist de QA

## Antes de Publicar

- [ ] Instalar o GTM no GreatPages logo apos `<head>` e o `noscript` logo apos `<body>`.
- [ ] Importar `gtm-hospi-ga4-whatsapp.json` usando `Combinar` + `Substituir acionadores, tags e variáveis conflitantes`.
- [ ] Conferir a variável `Constant - GA4 Measurement ID` com valor `G-HL9E1K7060`.
- [ ] Conferir a conversão Google Ads existente: ID `18382166075` e label `Y6uxCJfYweQcELuwpr1E`.
- [ ] Se usar n8n, adicionar o webhook separadamente; ele não faz parte deste pacote.

## Preview GTM

- [ ] Abrir `https://lp.hospi.com.br/` pelo Preview do GTM.
- [ ] Confirmar evento `hospi_page_view`.
- [ ] Rolar ate 25%, 50%, 75% e 90%; confirmar `hospi_scroll_depth`.
- [ ] Clicar em `Conhecer os atendimentos`; confirmar `hospi_section_nav_click`.
- [ ] Clicar em `Agendar minha consulta`; confirmar `hospi_whatsapp_click`.
- [ ] Clicar em CTA de card de servico; confirmar `hospi_service_click` com `service_name`.
- [ ] Clicar em Google Maps; confirmar `hospi_map_click`.
- [ ] Confirmar que nenhum evento envia telefone, nome, email ou dado medico como parametro ao GA4.

## GA4

- [ ] Abrir DebugView.
- [ ] Confirmar eventos com parametros `cta_text`, `cta_position`, `cta_area`, `service_name`, `page_location`, `utm_*`, `gclid`, `gbraid`, `wbraid`.
- [ ] Criar dimensoes customizadas para `cta_area`, `cta_position`, `service_name`, `utm_source`, `utm_campaign`.
- [ ] Marcar `generate_lead_hospi` como conversao.

## Google Ads

- [ ] Conferir se Google Ads esta vinculado ao GA4.
- [ ] Criar conversao nativa de site para lead/WhatsApp.
- [ ] Usar tag Google Ads do GTM como conversao primaria.
- [ ] Importar `generate_lead_hospi` do GA4 apenas se a conta nao tiver conversao nativa ou como secundaria.
- [ ] Testar no Tag Assistant se a conversao nativa dispara uma vez por clique de WhatsApp.
