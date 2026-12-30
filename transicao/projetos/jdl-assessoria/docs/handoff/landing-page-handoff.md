# Handoff de landing page — JDL Assessoria ANTT

**Data:** 08/09/2026  
**Projeto:** encerrado em 01/09/2026  
**Status do material:** protótipo visual criado para apresentação; implementação produtiva, design-fonte e tracking não localizados na KB.

> Este documento usa a estrutura da skill de landing page/design handoff. O protótipo visual está em `landing-page-jdl.html`. Ele organiza o que deve ser preservado ou validado caso a página seja retomada; não afirma que a LP foi publicada.

## 0. Protótipo visual

- **Arquivo:** `docs/handoff/landing-page-jdl.html`.
- **Direção:** Futurista premium, dark-first, com grafite, verde-lima, menta e violeta.
- **Escopo:** navegação, hero, cenário/problema, solução, serviços, públicos, jornada, CTA visual e footer.
- **Interações demonstrativas:** navegação por âncoras, header ao rolar, reveal suave e alternância claro/escuro.
- **Fora do escopo:** formulário, WhatsApp real, pixels, CAPI, GA4, CRM, deploy e dados de contato não confirmados.

## 1. Objetivo e contexto

Landing page para gerar contatos comerciais da JDL por WhatsApp, com foco em cadastro e regularização ANTT para transportadores e empresas relacionadas ao transporte.

- **Objetivo primário:** gerar conversas qualificadas.
- **Conversão esperada:** clique no WhatsApp e início de atendimento.
- **Oferta principal:** cadastro, inclusão, exclusão, recadastro e regularização ANTT.
- **Oferta complementar:** cursos de capacitação profissional; tratar como oportunidade a validar.
- **Diferencial relatado:** agilidade, frequentemente com emissão em aproximadamente 30 minutos.
- **CTA, número de WhatsApp e URL final:** A CONFIRMAR.

## 2. Público e mensagem

### Públicos prioritários

- Motorista transportador autônomo.
- Proprietário de transportadora ou frota.
- Cooperativa, indústria ou empresa com veículos pesados.
- Escritório e despachante parceiro.
- Motorista/entregador que precisa regularizar sua operação.

### Mensagem central a preservar

Comunicar de forma rápida e visual que a JDL resolve a necessidade de regularização ANTT, usando a carteirinha/identidade ANTT para gerar identificação imediata e evitando termos técnicos sem explicação.

### Mensagem a evitar

Não prometer aprovação, prazo garantido ou resultado regulatório que não esteja confirmado. Não misturar serviço ANTT com procura por emprego. Não usar a página para retomar campanhas ou automações sem aprovação explícita.

## 3. Arquitetura de conteúdo recomendada

| Seção | Função | Conteúdo necessário | Status |
|---|---|---|---|
| Hero | Explicar serviço e gerar ação | Headline, subheadline, imagem da carteirinha e CTA WhatsApp | Copy/design A DEFINIR |
| Problema | Tornar a urgência compreensível | Situações de cadastro pendente, suspensão ou necessidade de inclusão | Validar com cliente |
| Solução | Mostrar escopo | Cadastro, inclusão, exclusão, recadastro e regularização | Evidenciado na KB |
| Como funciona | Reduzir fricção | Dados necessários, análise, emissão e retorno ao cliente | Fluxo exato A CONFIRMAR |
| Para quem é | Qualificar demanda | Autônomos, empresas, frotas, cooperativas e parceiros | Evidenciado na KB |
| Diferencial | Construir confiança | Agilidade e suporte próximo | Evidenciado como relato |
| Capacitações | Apresentar expansão | Cursos e possíveis combinações para profissionais/famílias | Oportunidade não testada |
| Prova social | Reforçar credibilidade | Depoimentos, quantidade de clientes e tempo de atuação | Não localizado |
| FAQ | Tratar dúvidas | Renovação, inclusão de veículo, pessoa física/jurídica e documentos | Perguntas finais A DEFINIR |
| CTA final | Converter | CTA WhatsApp e instrução do próximo passo | Número/link A CONFIRMAR |
| Footer | Dar segurança | Dados legais, contato, política e termos | Dados A CONFIRMAR |

## 4. Layout e comportamento responsivo

Não há Figma, screenshot ou código local da landing page. As regras abaixo são recomendações técnicas para uma futura implementação, não medidas extraídas de um design.

| Breakpoint recomendado | Comportamento |
|---|---|
| 1440px+ | Conteúdo centralizado; hero em duas colunas; CTA e prova visual no primeiro viewport. |
| 1024–1439px | Reduzir largura do container e manter duas colunas quando houver espaço. |
| 768–1023px | Empilhar blocos de conteúdo quando a leitura ficar comprimida; preservar CTA visível. |
| Até 767px | Uma coluna; CTA com alvo mínimo de 44px; botão WhatsApp fixo opcional, sujeito à aprovação. |

### Tokens de design

Os valores não foram localizados. Definir antes da implementação:

| Token | Valor | Uso |
|---|---|---|
| `color-brand` | A DEFINIR | CTA, links e destaques |
| `color-text` | A DEFINIR | Texto principal |
| `color-muted` | A DEFINIR | Apoio e legendas |
| `color-surface` | A DEFINIR | Cards e blocos |
| `color-border` | A DEFINIR | Divisórias e campos |
| `font-heading` | A DEFINIR | H1–H3 |
| `font-body` | A DEFINIR | Texto corrido |
| `spacing-section` | A DEFINIR | Respiro entre seções |

## 5. Componentes, estados e interações

| Componente | Estados mínimos | Comportamento |
|---|---|---|
| CTA WhatsApp | padrão, hover, foco, toque | Abrir link oficial com mensagem pré-preenchida somente após definir número e texto. |
| CTA fixo mobile | visível, foco, oculto | Permanecer acessível sem cobrir conteúdo; validar antes de publicar. |
| Formulário, se existir | vazio, foco, loading, erro, sucesso | Campos, consentimento e destino do lead A CONFIRMAR; não criar formulário sem definição do CRM. |
| FAQ accordion | fechado, aberto, foco | Permitir teclado; usar `button` e `aria-expanded`. |
| Imagem da carteirinha | carregando, disponível, ausente | Usar `alt` descritivo e fallback; não expor documento pessoal real. |
| Erro de WhatsApp | link indisponível | Exibir contato alternativo aprovado ou instrução de tentativa posterior. |

## 6. Tracking e mensuração

**Status atual:** pixels, IDs, eventos e validação ponta a ponta não foram localizados.

### Eventos recomendados

- `PageView`/`page_view` na entrada.
- `ViewContent`/visualização da seção de serviço.
- `Lead` quando houver clique válido no WhatsApp ou envio de formulário, conforme regra aprovada.
- `Contact` como evento auxiliar, se a implementação utilizar essa taxonomia.

### Requisitos

- Definir Pixel Meta, GA4, Google Ads e eventual Clarity antes do desenvolvimento.
- Preservar UTMs e `fbclid` no clique para o WhatsApp ou no formulário.
- Registrar origem, campanha, conjunto/anúncio, serviço e data no Kommo quando tecnicamente possível.
- Validar evento no navegador, GA4 DebugView e CRM.
- Documentar janela de atribuição e diferença entre conversa, lead qualificado, venda e receita.
- Não implementar CAPI, automação ou integração sem IDs, responsáveis e autorização.

## 7. SEO e conteúdo técnico

Definir antes da publicação:

- Title, meta description, canonical e Open Graph.
- `robots.txt`, sitemap e URL canônica.
- Schema `Organization`/`LocalBusiness` apenas com dados oficiais; FAQ schema somente para perguntas realmente visíveis.
- Headings com um único H1 e hierarquia H2/H3.
- Texto indexável sobre regularização ANTT, sem alegações não verificadas.
- Política de privacidade, consentimento e tratamento de dados pessoais.

## 8. Acessibilidade e qualidade

- Skip link e foco visível em todos os elementos interativos.
- Contraste WCAG 2.1 AA.
- Navegação completa por teclado.
- Labels associados a campos e mensagens de erro anunciadas.
- Imagens com `alt`, dimensões definidas e carregamento otimizado.
- Botões com área mínima de 44×44px.
- Respeitar `prefers-reduced-motion`.
- Testar mobile, conexão lenta, bloqueio de pop-up e link de WhatsApp inválido.

## 9. Assets e acessos

| Item | Status na KB | Próxima ação |
|---|---|---|
| Logo JDL | Não localizado | Solicitar arquivo aprovado |
| Carteirinha/identidade ANTT | Citada no check-in, arquivo não localizado | Solicitar imagem autorizada |
| Fotos/equipe | Não localizado | Solicitar somente se necessário |
| Depoimentos/provas | Não localizado | Validar autorização e fonte |
| Copy final | Não localizado | Aprovar com cliente |
| Design/Figma | Não localizado | Solicitar arquivo ou aprovar direção |
| Código/hospedagem | Não localizado | Confirmar responsável técnico |
| Pixel/GA4/Ads/CRM | Não localizado | Inventariar IDs e permissões |

## 10. Checklist de entrega

- [ ] Definir estilo visual, identidade, tokens e arquivo de design.
- [ ] Aprovar copy, CTA, número/link de WhatsApp e FAQ.
- [ ] Validar imagens, depoimentos e permissões de uso.
- [ ] Implementar HTML semântico, responsivo e acessível.
- [ ] Configurar tracking e UTMs com teste ponta a ponta.
- [ ] Validar integração com Kommo e definição de lead.
- [ ] Validar SEO, Schema, performance e links.
- [ ] Registrar URL publicada, hospedagem e responsável técnico.
- [ ] Não publicar, reativar mídia ou criar automações sem autorização formal.

## 11. Fontes e lacunas

**Fontes:** `docs/transicao-do-projeto.md`, `checkins/2026-08-13 - checkin-jdl - gmail-19ffc47c5e63ee73.md`, `links.md`, `AGENTS.md` e `CLAUDE.md`.

**Lacunas:** nenhum arquivo local de landing page, design, código, criativo, copy aprovada, prova social, URL de conversão, ID de tracking ou integração validada foi localizado. O site institucional consta em `links.md`, mas seu conteúdo externo não foi consultado como evidência local.
