---
name: account-handoff
description: 'Fluxo de offboarding e transição de clientes que estão saindo. Lê toda a KB, consolida performance, aprendizados, escopo, acessos, pendências e riscos, e gera pacote interno + materiais cliente-facing para encerramento. Use sempre que o account disser que um cliente está saindo, pediu cancelamento, encerrou o projeto, precisa fazer offboarding, handoff de saída ou documentação final.'
area: account
author: guilhermelippert
version: 2.0.0
---

# /account-handoff — offboarding

Transforme a KB de um cliente que está saindo em um pacote de **offboarding, encerramento e transição documentada**. O nome da skill é mantido por compatibilidade com o comando existente, mas o fluxo desta versão é de saída, não de entrada de vendas.

O objetivo é preservar contexto, números, aprendizados, ativos, decisões e responsabilidades sem inventar dados, sem apagar histórico e sem remover acessos automaticamente.

## Quando usar

Use quando o account disser ou der contexto de que:

- o cliente está saindo, cancelou ou pediu encerramento;
- o projeto acabou ou foi pausado;
- é preciso preparar offboarding, handoff final ou documentação de saída;
- é necessário entregar resumo de performance, acessos, campanhas, criativos e pendências;
- a conta precisa ser arquivada para uma futura retomada.

Não use este fluxo para kickoff de cliente novo. Se a intenção for vendas → operação, encaminhe para a skill de handoff de entrada correspondente quando existir.

## Princípios

- Não invente motivo, data efetiva, último dia, aceite, números ou entregas.
- Separe sempre EVIDÊNCIA, INFERÊNCIA e LACUNA.
- A solicitação do usuário pode confirmar que a conta está em saída; detalhes formais continuam como A CONFIRMAR quando não estiverem na KB.
- Preserve aprendizados antigos mesmo quando o projeto termina.
- Nunca registre senhas, tokens, chaves, cookies ou credenciais. Marque como [REDACTED] se aparecerem.
- Não pause campanhas, remova usuários, transfira ativos ou altere contratos sem autorização explícita e confirmação do alvo.
- Linguagem cliente-facing deve ser consultiva, objetiva e sem culpa.
- O relatório interno pode conter riscos e divergências; o material do cliente não pode expor falhas internas, acusações ou credenciais.
- Se houver recomendação estratégica, diferencie o que foi entregue do que é apenas recomendação futura.

## Passo 1 — Identificar e validar a KB

1. Detecte o cliente pela pasta corrente ou peça o caminho.
2. Trabalhe obrigatoriamente em squads/{squad}/clientes/{cliente}/.
3. Se a pasta não existir, pare e diga:
   "Cliente ainda não existe. Roda /novo-cliente primeiro para criar a pasta dentro do squad."
4. Confirme que a pasta tem estrutura de cliente: calls, docs, campanhas ou checkins.
5. Crie docs/offboarding/ se não existir.
6. Não abra .env. Pode ler .env.example apenas para entender nomes de integrações, nunca valores.

Se a saída não estiver explícita no pedido, confirme antes de gerar documentos. Se o usuário disser claramente que o cliente está saindo, prossiga e marque os detalhes formais ausentes como A CONFIRMAR.

## Passo 2 — Ler a KB inteira

Leia todos os arquivos não sensíveis da pasta do cliente:

- CLAUDE.md e AGENTS.md;
- links.md;
- tudo em calls/;
- tudo em checkins/;
- tudo em docs/;
- tudo em campanhas/;
- tudo em mission-control/;
- qualquer pasta de landing page, relatórios ou ativos;
- arquivos existentes em docs/offboarding/.

Não leia o conteúdo de .env. Não trate links externos como evidência consultada se o conteúdo não estiver localmente disponível.

Para cada fonte, registre:

- período e tipo de material;
- escopo e entregas realizadas;
- metas, investimento e métricas;
- campanhas, criativos, copies e aprendizados;
- contatos e responsáveis;
- decisões, promessas e pendências;
- integrações e acessos;
- divergências entre documentos;
- itens que precisam de confirmação para encerrar.

Se um arquivo for muito grande, leia por partes até o fim e registre qualquer corte técnico na resposta final.

## Passo 3 — Classificar o estado de saída

Use uma das categorias abaixo, sempre com fonte:

- PROJETO ENCERRADO — há confirmação explícita de encerramento;
- SAÍDA CONFIRMADA, FORMALIZAÇÃO PENDENTE — o account confirmou a saída, mas faltam data, motivo ou aceite;
- EM NEGOCIAÇÃO — existe intenção de saída, mas a decisão ainda não está concluída;
- PAUSADO — a operação está parada, sem evidência suficiente de encerramento;
- INDEFINIDO — os materiais não permitem classificar.

Não transforme uma queda de performance em encerramento. Não trate ausência de dados como prova de que uma entrega não aconteceu; escreva não localizado ou A CONFIRMAR.

## Passo 4 — Diagnosticar o fechamento

Antes de escrever recomendações, responda:

### O que precisa ser preservado?

- Números e períodos;
- aprendizados validados e hipóteses não testadas;
- campanhas, criativos, copies e briefings;
- acessos, responsáveis e integrações;
- pendências e entregas finais;
- contexto da relação com o cliente.

### O que precisa ser fechado?

- data de solicitação, data efetiva e último dia de operação;
- motivo formal, responsável pelo aceite e canal de entrega;
- escopo final e entregas ainda esperadas;
- atribuição de receita, vendas e conversões;
- situação de campanhas, ativos e acessos;
- necessidade de rotação ou remoção de acessos após aceite.

### Restrição de encerramento

Se houver um gargalo para concluir o offboarding, nomeie-o: por exemplo, falta de aceite, dados sem atribuição, ativos espalhados ou acessos não inventariados. Marque a análise como INFERÊNCIA quando não for uma afirmação direta da fonte.

## Passo 5 — Gerar o relatório interno

Crie docs/offboarding/offboarding.md com no máximo 150 linhas, salvo quando a quantidade de dados exigir mais detalhe. Use esta estrutura:

# Offboarding — [Cliente]

- Tipo e status;
- squad;
- responsável pelo registro;
- última atualização.

## 1. Status de encerramento

Tabela com status contratual, intenção de saída, data de solicitação, data efetiva, último dia, motivo, aceite e responsável pela confirmação. Toda ausência vira A CONFIRMAR.

## 2. Resumo executivo

Quem é o cliente, o que foi operado, números principais, principal aprendizado e estado da relação.

## 3. Escopo operado

Liste somente frentes evidenciadas nos arquivos.

## 4. Performance disponível

Mostre tabelas com período, investimento, receita, leads, vendas, CAC, ROAS ou outras métricas encontradas. Não calcule atribuição com dados ambíguos.

## 5. O que funcionou e aprendizados

Separe aprendizados validados, sinais parciais e hipóteses não testadas.

## 6. Riscos e pendências

Separe operação, mensuração, ativos, acessos, contrato e aceite.

## 7. Checklist de handoff/encerramento

Inclua confirmar com cliente, entregar e registrar, fechar operação e segurança.

## 8. Recomendações pós-encerramento

Diga o que preservar se houver retomada. Não abra novas frentes automaticamente.

## 9. Fontes e lacunas

Liste arquivos consultados e o que impede declarar encerramento definitivo.

## Passo 6 — Gerar o material cliente-facing

Crie docs/offboarding/offboarding-cliente.html como documento A4 pronto para PDF.

Requisitos:

- HTML único, sem dependências locais obrigatórias;
- visual profissional, limpo e positivo;
- CSS inline;
- @media print com tamanho A4 e sem controles;
- hint de impressão por cinco segundos em tela;
- sem alerta interno, acusação, credencial ou jargão de operação;
- primeira pessoa do plural: entregamos, consolidamos, recomendamos;
- mostrar apenas números com período e fonte;
- usar A CONFIRMAR quando um detalhe formal ainda não puder ser divulgado como concluído.

Estrutura:

1. Capa e status do encerramento;
2. Resumo executivo;
3. Performance consolidada disponível;
4. Escopo e entregas;
5. Aprendizados e próximos cuidados;
6. Checklist de transição e contatos pendentes.

## Passo 7 — Gerar hand-off completo

Quando o pedido for equivalente ao pacote produzido para Aura e Pele, crie também:

- docs/handoff/hand-off-completo-YYYY-MM-DD.md — registro interno completo para quem assumir a conta ou arquivar o projeto;
- docs/handoff/resumo-stakeholder-{slug}.md — resumo objetivo para liderança/stakeholder;
- docs/handoff/resumo-stakeholder-{slug}.html — versão visual para leitura e encaminhamento.

O hand-off completo pode ter mais detalhe que o relatório interno, mas deve continuar baseado apenas na KB. O resumo de stakeholder deve caber em uma leitura rápida e separar receita total de receita atribuída à mídia.

## Passo 8 — Atualizar contexto e Mission Control

Atualize CLAUDE.md e AGENTS.md com o status real da conta, sem apagar contexto histórico. Inclua:

- status de saída;
- último período de operação conhecido;
- link para o pacote de offboarding;
- pendências formais;
- orientação para não remover acessos sem aceite.

Atualize ou crie mission-control/ preservando histórico:

- okr-quarter.md: marque o objetivo como encerrado, pausado ou A CONFIRMAR; preserve KRs e fontes;
- apostas-vivas.md: marque apostas como confirmadas, mortas ou não testadas apenas quando houver evidência;
- combinados.md: separe pendentes, em andamento e feitos;
- personas-call.md: preserve como referência de relacionamento;
- historico-checkins.md: mantenha as calls em ordem cronológica;
- historico-preparacoes.md: registre a preparação do offboarding.

Não delete campanhas, relatórios, calls, checkins ou acessos documentados durante este fluxo.

## Passo 9 — Acessos e segurança

Crie uma seção de inventário com:

- plataforma;
- tipo de acesso;
- responsável atual;
- responsável de destino;
- status: confirmado, pendente ou não localizado;
- ação necessária.

Nunca inclua o valor da senha ou token. Se encontrar credencial em fonte local, não reproduza. Recomende rotação e validação de 2FA, mas não execute a rotação sem autorização.

Não remova acessos automaticamente. A remoção só entra no checklist após:

1. aceite formal do pacote;
2. confirmação do responsável de destino;
3. registro da data e do alvo da remoção.

## Passo 10 — Validação

Antes de concluir:

- confirme que os dois arquivos de contexto são idênticos;
- confirme que todos os arquivos gerados existem;
- rode diff --check;
- valide HTML, JSON-LD e JavaScript inline quando existirem;
- verifique que o material cliente-facing não contém alerta interno, senha, token ou acusação;
- confira links relativos e fontes;
- confirme que o histórico antigo foi preservado;
- não declare encerramento definitivo se aceite/data/motivo ainda forem A CONFIRMAR.

## Resumo final para o usuário

Informe:

Handoff de saída concluído para [cliente].

docs/offboarding/
- offboarding.md
- offboarding-cliente.html

docs/handoff/
- hand-off-completo-YYYY-MM-DD.md
- resumo-stakeholder-{slug}.md
- resumo-stakeholder-{slug}.html

Também foram atualizados CLAUDE.md, AGENTS.md e Mission Control.

Destaque:

- status identificado;
- período e métricas disponíveis;
- aprendizados preservados;
- pendências críticas;
- acessos que ainda exigem confirmação;
- o que não foi executado por depender de autorização.

Finalize perguntando:

"Tem algo que eu errei ou que falta no encerramento? Quer adicionar alguma informação que não estava nos arquivos?"

E confirme:

"Pronto. O pacote de offboarding está salvo na KB. Depois que novos dados ou o aceite chegarem, rode /contexto novamente para atualizar."
