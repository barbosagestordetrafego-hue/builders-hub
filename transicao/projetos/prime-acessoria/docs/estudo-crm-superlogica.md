# O Ecossistema de Integrações do CRM Superlógica: Arquitetura Comercial, Conectividade de APIs e Otimização do Fluxo de Trabalho Imobiliário

A digitalização do mercado imobiliário exige a consolidação de infraestruturas tecnológicas capazes de unificar a captação de clientes, a gestão de ativos e a administração financeira de contratos. No centro desta evolução, a fusão entre a Superlógica e a plataforma Arbo resultou no CRM Superlógica, uma ferramenta de gestão comercial concebida para atuar de forma integrada ao ERP de locação e vendas da companhia. Esta sinergia mitiga a perda de dados entre o primeiro contacto do lead e a assinatura do contrato, reduzindo a burocracia e acelerando o tempo de resposta das equipas comerciais.

Este relatório analisa a arquitetura técnica, os fluxos de dados, os protocolos de segurança e as ferramentas terceiras homologadas que compõem o ecossistema de integrações do CRM Superlógica.

## 1. Integração Core: CRM Superlógica (Arbo) & ERP Superlógica

A ligação nativa entre a frente de gestão comercial (CRM) e o motor financeiro de administração de locação (ERP) constitui o pilar central de eficiência da Superlógica. O fluxo de dados foi desenhado para assegurar que as propostas comerciais finalizadas no CRM transitem para o ERP sem necessidade de digitação manual, eliminando falhas humanas que comprometem a credibilidade das imobiliárias.

### Sincronização Assíncrona de Propostas e Contratos

Quando uma proposta de locação ou venda é aprovada e finalizada no CRM Superlógica, o sistema dispara um gatilho de exportação. Os dados cadastrais dos locatários, fiadores, proprietários e as condições financeiras acordadas são transmitidos para o ERP. O sistema financeiro recebe estas informações e gera automaticamente o rascunho do contrato de locação, agilizando o faturamento, a emissão de boletos de aluguer, as apólices de seguro-incêndio e as regras de repasse automático ao proprietário por meio de split de pagamentos.

### Protocolo de Autenticação Técnica (App Token e Access Token)

A comunicação segura entre as duas plataformas assenta num mecanismo de handshake assíncrono por meio de chaves criptográficas. Os administradores do sistema realizam a configuração seguindo as etapas detalhadas na tabela abaixo:

| Etapa | Interface de Origem | Ação Técnica Realizada | Objetivo do Processo |
|---|---|---|---|
| 1. Geração do Token de Aplicação | CRM Superlógica | Aceder ao menu "Integrações > Integrações Personalizadas", clicar em "Novo Registo" e selecionar a opção "Superlógica - Locação". | O CRM gera um código exclusivo denominado App Token, que identifica a instância comercial do utilizador. |
| 2. Liberação de Acesso no ERP | ERP Superlógica | Aceder ao perfil do utilizador, navegar até "Todos os usuários > APP Integração com outros sistemas > Aplicativos liberados", clicar em "Liberar aplicativo" e selecionar "Outro Aplicativo". | O utilizador insere o App Token copiado do CRM. O ERP reconhece a aplicação sob o nome "AppArbo" e gera um Access Token. |
| 3. Validação Final de Comunicação | CRM Superlógica | Retornar ao ecrã de integração do CRM, colar o Access Token disponibilizado pelo ERP no campo correspondente e clicar em "Salvar". | Conclui a autenticação de segurança mútua, ativando a transmissão de propostas e dados de vistorias. |

## 2. Captação de Leads e Tráfego Pago: Meta Ads e Google Ads

O investimento em anúncios pagos nas plataformas do Google e da Meta representa uma das principais vias de geração de oportunidades no setor imobiliário. Para evitar o arrefecimento do lead — fenómeno em que o potencial cliente perde o interesse devido à demora no atendimento —, o CRM Superlógica disponibiliza canais de captura automatizada em tempo real.

### Integração Nativa com Facebook Lead Ads

A integração nativa com os formulários instantâneos da Meta garante que o lead preenchido no Instagram ou no Facebook seja injetado no CRM em poucos segundos, sem necessidade de download manual de planilhas CSV. O administrador estabelece a ligação autenticando o perfil organizacional na aba "Integrações > Integração de Leads" do CRM. Posteriormente, no Meta Business Suite, é obrigatório aceder ao menu "Integrações > Lead Access" e associar a aplicação "Integração de Leads Arbo" ao CRM da empresa.

Para que a triagem e distribuição automática de leads ocorram com precisão, a parametrização dos formulários na Meta deve seguir um padrão estrito:

| Parâmetro / Campo | Configuração Requerida no Formulário | Função no CRM Superlógica |
|---|---|---|
| Campos de Identificação | Nome Completo, Telefone (obrigatório para entrada no sistema) e E-mail. | Criação da ficha de contacto primária do lead. |
| Vínculo do Imóvel (ref) | Parâmetro personalizado na aba de configurações do formulário. Valor deve ser o código exato do imóvel (ex: AP0001_ARBO). | Associa o lead automaticamente ao imóvel anunciado, permitindo que o corretor conheça o perfil de busca de imediato. |
| Vínculo do Time (ref_time) | Parâmetro opcional na aba de configurações do formulário. Valor deve ser o ID da equipe comercial. | Direciona o lead para a equipe comercial parametrizada. |
| Perfil da Equipa Comercial | Configuração no menu "Times" do CRM. Deve ser do tipo Account Executive (AE). | Garante que apenas as equipas de vendas ativas e qualificadas recebam a oportunidade. |

### Integração de Leads via Zapier e API Gateway

Quando a imobiliária necessita de fluxos de qualificação personalizados antes da entrada no CRM, a integração é realizada através do Zapier. O Zapier conecta o CRM a milhares de ferramentas externas através de um convite privado e autenticação baseada em API Key, gerada na secção de integrações personalizadas do CRM.

No fluxo de integração de leads via Zapier, a arquitetura utiliza o envio de dados via protocolo HTTP POST estruturado em formato JSON. O acionador (Trigger) no Zapier capta o novo lead do Facebook Ads e executa a ação utilizando a ferramenta Webhooks by Zapier. A requisição de rede é direcionada ao endpoint de produção da Superlógica (hospedado na AWS):

```
https://sr3qgnognj.execute-api.sa-east-1.amazonaws.com/production/cliente
```

Para garantir a integridade da transmissão, as configurações de processamento do webhook devem manter os parâmetros "Wrap Request in Array" definidos como NO e "Unflatten" como YES.

## 3. Distribuição de Anúncios: Marketplace XML e Portais Imobiliários

O CRM Superlógica atua como um hub centralizador de divulgação de stock, conectando o catálogo de imóveis da imobiliária a mais de 70 portais de anúncios parceiros. Esta distribuição é feita através do envio automatizado de feeds XML, eliminando o retrabalho de cadastrar o mesmo imóvel em múltiplas plataformas.

### Configuração do Canal XML no Marketplace

O processo de partilha e atualização das cargas XML é gerido através do menu lateral do CRM na secção "Marketplace". Para configurar uma nova carga, o administrador segue os passos estruturados na tabela abaixo:

| Fase do Fluxo | Ação do Utilizador no CRM | Atividade Externa / Processamento |
|---|---|---|
| 1. Criação da Carga | Aceder a "Marketplace", clicar em "Adicionar portal" e selecionar o parceiro contratado (ex: Grupo OLX, ZAP, VivaReal, Imovelweb, Chaves na Mão ou Buskaza). | O sistema Superlógica cria uma estrutura de dados de exportação dedicada ao portal selecionado. |
| 2. Alocação de Cotas | Definir o nome da carga e preencher a quantidade máxima de imóveis normais, destaques e superdestaques contratados junto ao portal. | O sistema estabelece os limites máximos de exportação para evitar cobranças de excedentes. |
| 3. Sincronização XML | Salvar as configurações, copiar o Link XML gerado automaticamente pelo CRM e enviá-lo ao consultor de suporte do portal de anúncios. | O portal de anúncios agenda leituras diárias automatizadas do feed XML, atualizando os preços, descrições e fotografias. |

### Regras de Carga, Priorização e Consistência de Dados

Se o catálogo de imóveis ativos da imobiliária for superior ao limite contratado de anúncios no portal, a Superlógica executa regras de distribuição baseadas em dois critérios de seleção:

- **Seleção Automática:** O algoritmo do CRM prioriza o envio dos imóveis que apresentam melhor nota de preenchimento, avaliando a qualidade dos anúncios com base no número de fotos, descrições ricas, detalhes de condomínio e IPTU.
- **Seleção Manual:** O gestor pode forçar a entrada de imóveis específicos inserindo os códigos exclusivos dos imóveis separados por vírgula na área administrativa da carga imobiliária.

Para evitar anúncios de baixa qualidade, o Marketplace apresenta um painel de "Imóveis Inconsistentes". Anúncios que apresentem ausência de CEP, falta de fotografias de apresentação ou endereços incompletos são automaticamente bloqueados e retirados do link XML até que a imobiliária execute a ação corretiva na ficha do imóvel.

## 4. Integração com Plataformas Especializadas do Setor Imobiliário

O CRM Superlógica disponibiliza conectividade com sistemas especializados que otimizam desde o atendimento inicial por Inteligência Artificial até às vistorias físicas dos imóveis. Esta flexibilidade permite que a imobiliária componha um ecossistema operacional robusto.

### Vistorias Imobiliárias: Rede Vistorias e Owli

A elaboração de laudos de vistoria de entrada e saída é automatizada através de uma parceria oficial com o ecossistema "Rede Vistorias". Após a criação de uma conta na Rede Vistorias, o gestor localiza o Api Key no painel administrativo do parceiro e cola-o no menu "Contratos > Vistorias > Engrenagem" do CRM Superlógica. Para concluir o circuito, a URL de webhook do parceiro é direcionada para:

```
https://apps.superlogica.net/imobiliaria/api/publico/webhookvistorias
```

Uma vez ativa a ligação, o sistema disponibiliza o botão "Solicitar vistoria terceirizada" na ficha do contrato. Os dados de agendamento e o laudo de vistoria concluído pelo perito de campo são anexados ao contrato de arrendamento no ERP de forma automatizada.

### Ecossistema de Parcerias e Conectividade de Leads

O CRM Superlógica expande a sua conectividade através de integrações dedicadas a capturar, qualificar ou exportar leads e imóveis entre diversas soluções do mercado nacional:

- **Kurole:** Integração homologada que viabiliza o envio automatizado de clientes e dados cadastrados a partir da página de vendas da Kurole diretamente para o CRM Superlógica.
- **C2S Contact Sales:** Canal focado na aceleração de vendas que centraliza os leads recebidos e otimiza o tempo de primeiro contacto dos corretores.
- **DWV e Órulo:** Integrações que conectam o portefólio de lançamentos imobiliários das construtoras e incorporadoras ao CRM. A ferramenta sincroniza tabelas de preços, plantas e materiais promocionais atualizados em tempo real.
- **Imobzi:** Permite a exportação direcionada de leads qualificados gerados no ecossistema Superlógica para o sistema Imobzi.
- **Botleads / Roboticon:** Solução que atua na triagem de leads, conectando o CRM Superlógica a webhooks, plataformas de tráfego e assistentes de conversação baseados em IA generativa (como Lais, Maya ou Botchats).

## 5. Integrações Financeiras e de Automação de Marketing via Pluga

A automatização de réguas de cobrança e fluxos de nutrição de marketing baseados em eventos financeiros é executada via Pluga, que conecta o módulo de "Superlógica Assinaturas" a diversas aplicações SaaS de forma simplificada.

```
                     ┌──► RD Station Marketing (Nutrição e réguas frias)
                     ├──► MailChimp (E-mail marketing comercial)
[Superlógica Assinatura] ──┼──► WhatsApp Business API (Lembretes de vencimento)
                     ├──► Google Sheets (Auditoria de faturamento)
                     └──► Trello / Nibo (Gestão financeira e tarefas)
```

### Configuração e Mapeamento de Webhooks na Pluga

A arquitetura de integração da Pluga com a Superlógica utiliza webhooks transacionais. O utilizador cria uma conta na Pluga, escolhe o modelo de automatização e obtém uma URL de escuta exclusiva. No painel administrativo da Superlógica, acede ao menu "Apps > Webhooks" e cola o link da Pluga no campo "URL alvo".

O fluxo transita com base em eventos e na partilha de metadados estruturados:

- **Gatilhos Financeiros de Origem:** A Superlógica envia dados à Pluga quando ocorrem eventos como "Cobrança estornada", "Cobrança liquidada", "Cobrança pendente" ou "Assinatura criada".
- **Campos Disponíveis para Mapeamento:** O payload enviado pela Superlógica inclui CPF/CNPJ, e-mail, contacto telefónico, morada de faturação, juros e multas incidentes, itens de cobrança detalhados e o valor total transacionado.
- **Ações de Destino (Exemplo: WhatsApp Business API):** Ao captar o gatilho de cobrança liquidada ou pendente, a Pluga aciona de imediato um modelo de mensagem transacional no WhatsApp Business API, notificando o inquilino ou comprador com o link atualizado do boleto, reduzindo a inadimplência.

Esta mesma conectividade permite enviar dados de novos assinantes para o RD Station Marketing ou MailChimp, iniciando fluxos automáticos de e-mails educativos sobre o uso do imóvel, regras de condomínio ou campanhas de fidelização de clientes.

## 6. Matriz Geral de Conectividade do CRM Superlógica

A tabela abaixo compila todas as capacidades de integração e protocolos operados no ecossistema do CRM Superlógica, estruturados por categoria funcional.

| Categoria da Integração | Sistemas Homologados | Protocolo Técnico Principal | Tipo de Fluxo de Dados | Finalidade Operacional |
|---|---|---|---|---|
| Sincronização ERP | ERP Superlógica Imobiliárias. | Tokenização de Segurança (App & Access Token). | Bidirecional (CRM ◄──► ERP). | Transforma propostas comerciais fechadas em contratos financeiros ativos. |
| Geração de Leads (Ads) | Meta Ads (Facebook/Instagram). | Autenticação OAuth 2.0 e Lead Access. | Unidirecional (Meta ──► CRM). | Recebimento instantâneo de leads qualificados com código de imóvel (ref). |
| Conectividade Genérica | Zapier. | API Key Privada e Webhooks (POST JSON). | Unidirecional (Fontes ──► CRM). | Captura leads de landing pages de vendas e sites externos estruturados. |
| Divulgação Comercial | Portais Imobiliários (+70 portais). | Cargas de integração baseadas em links XML. | Unidirecional (CRM ──► Portais). | Publicação em lote de stock de imóveis com atualização diária agendada. |
| Vistorias Físicas | Rede Vistorias. | Chave de API e webhook dedicado de vistorias. | Bidirecional (CRM ◄──► Parceiro). | Terceirização de vistorias com geração e anexo automático de laudos. |
| Incorporação de Portefólio | DWV & Órulo. | Integrações de APIs de catálogo imobiliário. | Unidirecional (Parceiro ──► CRM). | Sincroniza lançamentos imobiliários de construtoras no stock de vendas. |
| Automação Comercial | Botleads / Roboticon. | Webhooks de entrada e saída. | Bidirecional (CRM ◄──► Parceiro). | Qualifica e distribui leads em ligação com bots de atendimento por IA. |
| Exportação Comercial | Imobzi. | Sincronização de API transacional de leads. | Unidirecional (CRM ──► Imobzi). | Envia oportunidades de venda para processamento comercial no Imobzi. |
| Importação Comercial | Kurole. | Integração de formulário de venda. | Unidirecional (Kurole ──► CRM). | Recebe clientes cadastrados em hotsites e páginas externas no CRM. |
| Automações de Fluxo | Pluga. | Conetividade de Webhook estruturado da Pluga. | Bidirecional (CRM/ERP ◄──► Apps). | Disparos para WhatsApp Business, RD Station, Google Sheets, Trello e Nibo. |

## 7. Conclusões e Recomendações Estratégicas de Integração

A análise da arquitetura do CRM Superlógica evidencia que a ferramenta atua como um consolidador operacional, transformando tarefas fragmentadas num ecossistema linear de dados. A eliminação do retrabalho e da digitação manual de propostas de locação e venda reduz os ciclos de conversão e a inadimplência, garantindo que os dados transitem de forma segura e auditável entre as equipas de vendas, marketing e contabilidade.

Para maximizar a produtividade e garantir o retorno sobre o investimento, recomendam-se as seguintes diretrizes práticas para a gestão imobiliária:

- **Homologação Obrigatória de Parâmetros de Campanhas:** Ao rodar campanhas de tráfego pago na Meta ou via Zapier, a equipa de marketing deve validar rigorosamente a presença dos parâmetros `ref` e `ref_time` nos formulários de captação. A ausência desta configuração direciona o lead para uma fila de triagem geral sem associação com o imóvel desejado, gerando atritos operacionais.
- **Gestão de Cargas XML e Saneamento de Dados:** Deve ser estabelecida uma rotina diária ou semanal para analisar e corrigir imóveis sinalizados como "Inconsistentes" na aba de Marketplace. Manter os anúncios com dados cadastrais completos (CEP, metragem, taxas de condomínio e fotos de alta definição) garante um melhor posicionamento orgânico e aproveitamento máximo das cotas dos portais contratados.
- **Governança de Dados via Pluga:** Ao conectar a Superlógica a ferramentas externas através da Pluga, deve ser desenhado um fluxo estrito de consentimento e manipulação de informações confidenciais de clientes (CPF, e-mail e dados financeiros) em conformidade com a LGPD. Recomenda-se desativar o mapeamento de campos que não possuam utilidade operacional direta no sistema de destino.
- **Uso Inteligente das APIs de Leads e Imóveis:** Imobiliárias com grandes operações devem explorar as bibliotecas da "API LEADS" e "API IMÓVEIS" para alimentar painéis proprietários de Business Intelligence (BI). Isto permite cruzar a taxa de esforço das equipas de vendas com a conversão de canais de captação, assegurando uma tomada de decisão comercial baseada em dados reais do mercado imobiliário.
