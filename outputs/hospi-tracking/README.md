# Hospi - Arquitetura de Tracking GTM/GA4

Data: 2026-09-01

## Diagnostico da LP

URL auditada: https://lp.hospi.com.br/

- Plataforma: GreatPages.
- Titulo atual: `Nova pagina`.
- GTM/GA4/Google Ads detectado no HTML: nenhum.
- Formularios detectados: nenhum.
- Conversao principal: clique em WhatsApp.
- WhatsApp: `https://wa.me/8681807779`.
- CTAs de WhatsApp encontrados: nav, hero, cards de servico, secao final, rodape e botao flutuante.
- Localizacao: Rua Sao Pedro, 1985, Centro Sul, Teresina PI.

## Recomendacao GA4

Use o GA4 existente `G-HL9E1K7060` se ele pertence ao mesmo cliente/marca e esta conectado ao Google Ads do cliente. Nao precisa criar uma propriedade "zerada" so porque a LP e nova. Para Google Ads, o historico e o vinculo da propriedade ajudam mais do que um GA4 limpo.

O melhor desenho aqui e:

- manter a propriedade GA4 atual;
- criar eventos especificos da LP da Hospi;
- marcar apenas `generate_lead_hospi` como conversao no GA4;
- configurar uma conversao nativa do Google Ads para WhatsApp como primaria quando houver `AW-CONVERSION_ID/CONVERSION_LABEL`;
- usar eventos GA4 importados como secundarios ou diagnosticos, para evitar duplicidade de otimizacao.

Crie nova propriedade GA4 apenas se a propriedade atual estiver misturando outro negocio, outra marca, dados muito sujos ou uma governanca que o cliente nao controla.

## Eventos do Pacote

- `hospi_page_view`: page view customizado com UTMs/click IDs preservados.
- `hospi_scroll_depth`: scroll em 25%, 50%, 75% e 90%.
- `hospi_section_nav_click`: cliques em menu/ancoras internas.
- `hospi_whatsapp_click`: qualquer clique para WhatsApp.
- `hospi_service_click`: clique em CTA de servico, com `service_name`.
- `hospi_map_click`: clique para Google Maps.
- `generate_lead_hospi`: conversao primaria, disparada junto do clique de WhatsApp.

## Arquivos

- `gtm-hospi-ga4-whatsapp.json`: pacote GTM v2 compatível com o contêiner atual `GTM-KR9X33VC`.
- `hospi-datalayer-snippet.html`: snippet para inserir via Custom HTML no GTM ou no head da LP.
- `qa-checklist.md`: roteiro de validacao antes de publicar.

## Como importar no contêiner atual

O arquivo foi preparado para **Combinar** com o contêiner existente da Hospi:

1. Selecione `Combinar`.
2. Marque `Substituir acionadores, tags e variáveis conflitantes`.
3. Revise a prévia e confirme.

O pacote não inclui uma segunda tag de Google Ads: o contêiner atual já possui a conversão `Google Ads - Conversao Contato (WhatsApp)` com ID `18382166075` e label `Y6uxCJfYweQcELuwpr1E`. Isso evita contar o mesmo clique duas vezes.

## IDs e pendências antes do Go-live

- GTM Container ID confirmado: `GTM-KR9X33VC`.
- GA4 Measurement ID confirmado: `G-HL9E1K7060`.
- Google Ads já configurado no contêiner: ID `18382166075`, label `Y6uxCJfYweQcELuwpr1E`.
- Instalar o GTM no GreatPages, se ainda não estiver instalado.
- Opcional: URL de webhook n8n para registrar leads em Sheets/CRM.
