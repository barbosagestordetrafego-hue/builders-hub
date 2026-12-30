---
date: 2026-10-27
tipo: conversa
tags: [conversa, protocolot, qa, landing-page]
---

# Protocolo T: correções do QA das LPs

## Intenção do usuário

Corrigir as quatro falhas reproduzidas nas páginas Brasil e Europa em computador e celular.

## Ações realizadas

- Telefone com DDI internacional preservado em contato e responsável; máscara brasileira mantida apenas para número nacional.
- Europa: confirmação condicionada a HTTP bem-sucedido com corpo `ok`, timeout de 15 segundos, aviso de falha e reenvio sem duplicação concorrente.
- Rodapé das duas LPs aponta para a política existente `/politicas-de-privacidade`, validada com HTTP 200. Não foi redigido texto jurídico.
- 98 testes node:test aprovados e pacote estático compilado. Quatro combinações navegador/viewport aprovadas sobre o pacote local, com envios interceptados.
- Fonte oficial preservada no Git próprio da LP. Mudanças anteriores de `index.html` e `resultados.html` preservadas; nenhuma ação em Apps Script, CRM, banco ou produção.

## Limites e próximo passo

Implementação local. Sem commit, push, deploy, mensagens ou leads reais. Publicação e verificação pública dependem de autorização específica; a persistência real não foi testada.

## Arquivos e links relacionados

- [[MOC-ROI-Wolves]]
- [[michelle-barbosa-personal-t]]
- Story: `squads/ROI Wolves/clientes/michelle-barbosa-personal-t/lp/docs/stories/2026-10-27-lp-qa-corrections.md`.
- Evidências de QA: `/private/tmp/ris-lp-fixes/browser-report.json` e telas na mesma pasta.
