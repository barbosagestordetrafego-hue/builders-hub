---
date: 2026-09-29
hora: 15:00
tipo: conversa
tags: [conversa, prime, formulario, crm, meta-ads]
---

# Conversa — formulário de imóveis de alto padrão da Prime

## Intenção do usuário

Estruturar perguntas para qualificar leads de anúncios de casas de alto padrão e enviar as respostas ao CRM Superlógica para orientar o comercial.

## Resumo

A ata mais recente localizada foi o check-in de 23/07/2026. A reunião registrou 133 leads e três visitas agendadas no CRM atribuídas a anúncios, além da necessidade de melhorar o registro das etapas comerciais. A Prime informou que pretende concentrar a divulgação em casas de alto padrão.

A documentação oficial da Superlógica descreve `comentarioLead` como campo aceito para comentário inicial do lead. A documentação anterior também cita `corpo` para registro interno; `card_params` aparece como campo para UTMs/rastreamento, sem garantia documentada para respostas arbitrárias como campos estruturados.

## Decisões e aprendizados

- Priorizar poucas perguntas que indiquem aderência ao imóvel, prazo e prontidão de compra, evitando reduzir conversões com um interrogatório longo.
- Para campanhas de um imóvel específico, confirmar alinhamento com a faixa de preço do próprio imóvel em vez de impor faixas universais sem validar o portfólio.
- O workflow da Prime foi atualizado para compor as respostas extras de `raw_fields` no `comentarioLead` enviado à Superlógica, excluindo nome, telefone e e-mail.
- A Meta não foi alterada nesta execução: não havia ferramenta de criação de formulários Meta disponível nesta sessão.
- A validação n8n retornou 0 erros e 1 aviso preexistente de conexão no loop dos formulários. Não foi criado lead de teste no CRM.

## Ações realizadas

- Atualizado o workflow ativo `Facebook Forms → Superlógica | 2 Loops + Memória por Facebook ID` (`olaz0yvZkIYOb4Y4`) para encaminhar as respostas adicionais via `comentarioLead`.
- Revisada a documentação oficial da integração de leads Superlógica.
- Perguntas recomendadas para o formulário:
  1. O valor anunciado deste imóvel está dentro da faixa que pretende investir? (Sim; considero uma faixa próxima; prefiro conversar antes de definir.)
  2. Qual é o objetivo da compra? (Moradia; segunda residência; investimento; outro.)
  3. Em que prazo pretende comprar? (Até 30 dias; 1–3 meses; 3–6 meses; estou pesquisando.)
  4. Como pretende realizar a compra? (Recursos próprios; financiamento aprovado; pretendo financiar; venda de outro imóvel; ainda estou avaliando.)
- Manter nome, telefone e e-mail como campos de contato da Meta; usar o formulário de intenção mais alta/revisão de respostas, se disponível para o tipo de anúncio.

## Arquivos e links relacionados

- [[squads/ROI Wolves/clientes/prime-acessoria/checkins/Checkim 23.07]]
- [[obsidian-vault/conversas/2026-09-21-prime-ca1630-formulario-venda]]
- [Documentação Superlógica — integração de leads](https://imobiliarias.superlogica.com/hc/pt-br/articles/41461644285335-%C3%89-poss%C3%ADvel-enviar-os-clientes-da-minha-p%C3%A1gina-de-vendas-para-o-CRM-Superlogica)
