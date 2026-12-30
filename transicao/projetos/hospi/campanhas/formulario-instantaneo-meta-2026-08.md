# Formulário Instantâneo Meta — Hospi | Fase 1 (Ago/2026)

**Criado em:** 07/08/2026 · **Responsável:** Vitor Barbosa (GT)
**Campanha:** `[MLG] Fase 1 | Conversas WhatsApp | Teresina | Ago26` — ID `120248344964910290`
**Conta:** `1450213249217676` · **Página:** `308772405643865` (Hospi) · **BM:** `1563600847728221`
**Base estratégica:** [[../../../../../bases/estrategia/diagnosticos/hospi-2026-08-06|Diagnóstico TOC 06/08]]

> Onde montar: **Meta Business Suite → Todas as ferramentas → Formulários instantâneos** (ou direto no Gerenciador de Anúncios, na etapa de criativo do anúncio). O MCP de Meta Ads não expõe criação de formulário — é build manual.

---

## Pré-requisitos (bloqueiam a publicação)

| # | Item | Dono | Status |
|---|---|---|---|
| 1 | Aceitar os **Termos de Lead Ads** em https://www.facebook.com/legal/leadgen/tos | Admin da página Hospi | ❌ **Confirmado NÃO aceito** — API 07/08: `leadgen_tos_accepted: false` |
| 2 | **URL de política de privacidade** — obrigatória pelo Meta, sem ela o formulário não publica | Bianca (na LP nova) ou página simples publicada agora | ❌ Não confirmada em `hospi.com.br` |
| 3 | **Número de WhatsApp** para o botão da tela de agradecimento | Hospi | ❌ `SEM DADO` na KB |
| 4 | **Quem recebe e liga** — hoje não há integração com o CRM Biodata; leads saem por Business Suite / e-mail / CSV | Huldylan (call center) | ❌ A definir |
| 5 | **Dias e faixas de horário** a liberar no seletor de agendamento | Hospi | ❌ A confirmar [NOVO 09/08] |

O item 4 é o que decide se isso vira receita ou lead apodrecido. É a próxima restrição prevista no diagnóstico.

---

## Configuração do formulário

**Nome do formulário:** `Hospi | Agendamento | Teresina | Ago26`

**Tipo:** **Maior intenção** (com etapa de revisão antes do envio)

Por quê: o diagnóstico do dia 06/08 registra que a recepção já opera lotada e que Lucas quer ticket, não volume ("às vezes eu não preciso de tanto médico para ter uma receita legal"). Volume-otimizado inundaria a operação com lead de SUS e preço-sensível — o ramo negativo mapeado. Maior intenção entrega menos lead e mais agendamento.

**Idioma:** Português (Brasil)
**Compartilhamento:** Restrito — só quem vê o anúncio pode preencher

---

## 1. Introdução

**Imagem:** a mesma do anúncio
**Título:** `Agende sua avaliação no Hospi`
**Layout:** Lista

**Texto:**

```
Hospital de olhos em Teresina, no corredor oftalmológico do Centro.

• Equipe de especialistas com atuação reconhecida na região
• Consulta, exames e cirurgia no mesmo lugar
• Jornada rápida: muitos pacientes resolvem em até 2 dias
• Atendemos particular, convênios e SUS

Escolha abaixo o melhor dia e horário. Nossa equipe liga para confirmar.
```

> Última linha alterada em 09/08, junto com a entrada da pergunta nativa de agendamento. Como agora existe seletor de data, a promessa deixa de ser "entramos em contato" e passa a ser "escolha o horário". Muda o que a pessoa acha que está fazendo: ela não está pedindo informação, está marcando.

---

## 2. Perguntas

### Informações de contato (preenchimento automático)

| Campo | Observação |
|---|---|
| Nome completo | — |
| Telefone | O call center liga a partir daqui. Campo mais importante do formulário |

**E-mail ficou de fora de propósito** — cada campo a mais derruba conversão, e o canal de contato real da Hospi é telefone/WhatsApp. Entra na Fase 2, quando houver e-mail marketing rodando.

### Pergunta nativa de agendamento [ADICIONADA 09/08]

**Data e horário preferidos** (categoria "Agendamento de consulta" do Meta)

| Configuração | Valor |
|---|---|
| Dias disponíveis | Segunda a sexta (+ sábado, se a Hospi atende) |
| Faixas de horário | Manhã 8h às 12h · Tarde 14h às 18h |
| Antecedência mínima | 1 dia útil |
| Janela máxima | 14 dias |

> Deixar a tarde começando às 14h evita o horário em que a recepção lota. É o "hora marcada em vez de walk-in" que o Lucas pediu, aplicado direto na configuração do formulário. O lead sai daqui com horário escolhido e o call center liga para **confirmar**, não para descobrir.

### ⚠️ Por que NÃO usar os campos demográficos nativos

O Meta oferece Cidade, Estado, CEP e Endereço como campos nativos com preenchimento automático. **Nenhum deles entra aqui.** O autofill puxa do perfil do Facebook, que na faixa 45-65+ costuma estar desatualizado há anos: você receberia "Teresina" de gente de Codó e vice-versa. E é justamente essa resposta que vai decidir o direcionamento do Maranhão. Cidade entra como personalizada, digitada na hora. Dado limpo vale mais que meio ponto de conversão.

**CPF** (categoria Detalhes nacionais) também fica fora: derruba conversão com força e cria exposição de dado sensível sem necessidade. Coleta no balcão.

### Perguntas personalizadas (3)

**Q1 — Em qual cidade você mora?** *(múltipla escolha)*
```
Teresina
Timon (MA)
Outra cidade do Piauí
Outra cidade do Maranhão
Outro estado
```

> Esta pergunta **responde por dado** o combinado aberto desde 16/07 — Lucas perguntou se o direcionamento do Maranhão vai por cidade ou por estado. Em 14 dias a distribuição de respostas decide, sem achismo.

**Q2 — O que você quer agendar?** *(múltipla escolha)*
```
Consulta oftalmológica
Exame
Avaliação para cirurgia
Ainda não sei, quero orientação
```

**Q3 — Como pretende ser atendido?** *(múltipla escolha)*
```
Particular
Convênio
SUS
```

> Q3 é o filtro de ICP. Ela é o que transforma "lead" em unidade não-homogênea — que é exatamente como o Dilema do Vendedor (*slide 21*) se dissolve.

### ⚠️ O que NÃO perguntar

A política de saúde do Meta proíbe solicitar informação sobre condição médica. **Não** crie opções que nomeiem diagnóstico — "tenho catarata", "tratamento de glaucoma", "sou diabético". A Q2 está redigida em termos de **serviço**, não de condição, exatamente por isso. Mudar o texto dela é o caminho mais rápido para reprovação.

---

## 3. Aviso de privacidade

**Link da política:** `https://hospi.com.br/politica-de-privacidade` *(criar — ver pré-requisito 2)*

**Consentimento personalizado (LGPD) — caixa de marcação obrigatória:**

```
Autorizo o Hospi a entrar em contato por telefone e WhatsApp sobre meu agendamento.
```

A FMA de 15/06 apontou LGPD como pendência. Este checkbox resolve o consentimento na origem, em vez de virar dívida depois.

---

## 4. Tela de agradecimento

**Título:** `Horário solicitado com sucesso`

**Descrição:**
```
Nossa equipe liga em breve para confirmar seu agendamento.
Se preferir adiantar, fale com a gente agora no WhatsApp.
```

**Botão:** `Falar no WhatsApp` → `https://wa.me/55DDDNUMERO` *(preencher — pré-requisito 3)*

Motivo: o lead que clica aqui se auto-prioriza. Ele entra na fila do call center já quente e encurta o tempo até o primeiro contato — que é justamente a próxima restrição prevista.

---

## 5. Parâmetros de rastreamento

No campo "Rastreamento" do formulário:

```
utm_source=facebook&utm_medium=paid&utm_campaign=mlg_fase1&utm_content={{ad.name}}&utm_term={{adset.name}}
```

Permite atribuir a origem no CRM Biodata mesmo antes de existir integração automática.

---

## 6. Critério de MQL provisório

Fecha a pendência de `combinados.md` sem depender do treinamento comercial que segue sem data.

| Classificação | Regra a partir das respostas |
|---|---|
| **MQL** | Q1 ∈ {Teresina, Timon, outra cidade PI, outra cidade MA} **E** Q3 ∈ {Particular, Convênio} **E** escolheu data/horário **E** atendeu o contato |
| **Lead — fora de ICP** | Q3 = SUS |
| **Lead — fora de área** | Q1 = Outro estado |
| **Descartado** | Não atendeu após 3 tentativas em 48h |

Refina com Edu e o time comercial no treinamento. Até lá, este critério roda.

---

## 7. O que medir nos 14 dias

| Métrica | Onde | Baseline hoje |
|---|---|---|
| Custo por lead | Gerenciador de Anúncios | `SEM DADO` — é o que se cria |
| % MQL sobre lead | Planilha do call center | `SEM DADO` |
| % agendado sobre MQL | Planilha do call center | `SEM DADO` |
| % comparecimento | Recepção | `SEM DADO` |
| Distribuição da Q1 (cidade) | Download dos leads | `SEM DADO` — decide o direcionamento do MA |
| **% da data escolhida que virou comparecimento** | Recepção × download dos leads | `SEM DADO` — métrica nova, viabilizada pela pergunta nativa de agendamento. É o número mais próximo de receita sem integração |

**Releitura do diagnóstico:** 20/08/2026.
