---
date: 2026-09-17
hora: 09:16
tipo: conversa
tags: [conversa, whatsapp, agente, automacao]
---

# Conversa — 2026-09-17 09:16

## Intenção do usuário

Criar um bot que leia um grupo do WhatsApp, monitore as conversas e alimente um agente com contexto do projeto.

## Resumo

O caminho depende de o grupo ser compatível com a API oficial do WhatsApp Business. Para grupos existentes, não assumir que a Cloud API possa simplesmente entrar e ler tudo. Automação via WhatsApp Web é frágil e pode violar termos. A arquitetura recomendada é: número separado, ingestão autorizada, filtro/buffer, resumo persistido na KB do projeto e agente acionado por menção/comando ou rotina.

## Decisões e aprendizados

- Não usar número pessoal como primeira opção.
- Obter consentimento explícito dos participantes e definir retenção/redação de dados.
- Validar primeiro a elegibilidade da conta para a Groups API oficial.
- Manter o agente passivo por padrão; respostas automáticas ficam desligadas no MVP.

## Ações realizadas

- Pesquisada a documentação e política atual do WhatsApp.
- Identificada a diferença entre grupos existentes e grupos suportados pela API oficial.

## Arquivos e links relacionados

- [[README]]
- [[obsidian-vault/conversas/README]]
