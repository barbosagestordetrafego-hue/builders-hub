---
date: 2026-09-17
hora: 09:47
tipo: conversa
tags: [conversa, trafego-pago, analise, toc, experimentos]
---

# Protocolo de análise de tráfego pago

## Intenção do usuário

Padronizar análises de métricas, tráfego pago, campanhas e conversão em um fluxo rigoroso, orientado por dados e pela Teoria das Restrições.

## Resumo

O usuário definiu um protocolo em cinco fases: cálculo por código, hipóteses concorrentes, auditoria crítica, restrição dominante com fronteiras de segurança e registro do experimento.

## Decisões e aprendizados

- Não calcular ou cruzar métricas relevantes apenas no texto: usar código reproduzível sobre os dados disponíveis.
- Gerar no mínimo três hipóteses concorrentes, incluindo conversão/oferta, saturação de mídia e rastreamento/atribuição.
- Consultar o GBrain para recuperar aprendizados anteriores antes da conclusão.
- Testar suficiência amostral, sazonalidade e possíveis mudanças de plataforma antes de eliminar hipóteses.
- Identificar a restrição dominante com nível de confiança explícito; quando os dados forem insuficientes, tratar a conclusão como hipótese prioritária, não como certeza.
- Toda recomendação deve conter guardrails: orçamento máximo em risco, CPA tolerável, janela de avaliação e critérios de pausa/reversão.
- Registrar hipótese, ação, métrica de sucesso e prazo de revisão para fechar o loop de feedback.
- O detalhamento analítico não será comprimido pelo estilo Ponytail; Ponytail continua orientando a implementação técnica para reutilizar recursos existentes e evitar código desnecessário.

## Ações realizadas

- Consultada a memória do GBrain. A busca não retornou precedentes e operou em modo somente palavras-chave por ausência de embeddings.
- A síntese do GBrain ficou indisponível por falta de provedor LLM configurado.
- Protocolo adotado como padrão para futuras análises de tráfego pago.

## Arquivos e links relacionados

- [[HOME]]
- [[bases/estrategia/CLAUDE|Estratégia — A Regra]]
- [[bases/estrategia/metodos/toc-teoria-das-restricoes/README|TOC — Destilado]]
- [[obsidian-vault/conversas/README|Conversas e decisões]]
