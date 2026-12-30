# Conversas e decisões

Esta é a área de registro das conversas relevantes com o Codex/Claude Code.

## Como funciona

- O Obsidian acompanha os arquivos Markdown desta pasta automaticamente.
- Um serviço local observa `~/.codex/sessions` e cria/atualiza uma nota por sessão do Codex em `codex/`.
- Cada nota inclui o pedido do usuário, o histórico registrado e a última resposta do agente em **Resolução / resultado**.
- Para sessões manuais do Claude Code, `/resumo` continua disponível como alternativa explícita.
- Reflexões pessoais continuam sendo do usuário; o sincronizador só copia o histórico local do agente.

## Limite importante

O sincronizador depende do histórico local do Codex. Ele não acessa conversas antigas que existam apenas na nuvem nem faz uma síntese semântica nova: a “resolução” automática é a última resposta registrada pelo agente. O conteúdo permanece local e não é enviado para terceiros.

## Serviço automático

- Script: `scripts/sync-codex-chats-to-obsidian.sh`
- Configuração do macOS: `scripts/com.vitorbarbosa.codex-obsidian-sync.plist`
- Cópia executada pelo macOS: `~/.codex/sync-codex-chats-to-obsidian.sh`
- Frequência de verificação: 15 segundos
- Log: `.obsidian/codex-obsidian-sync.log` e `.obsidian/codex-obsidian-sync.error.log`
- Estado atual: preparado, mas pausado até o macOS liberar a escrita do processo em `Documents`.

Para verificar: `launchctl print gui/$(id -u)/com.vitorbarbosa.builders-hub.codex-obsidian-sync`.
Para desligar: `launchctl bootout gui/$(id -u)/com.vitorbarbosa.builders-hub.codex-obsidian-sync`.

## Índice

- [[obsidian-vault/00-Mapa-do-Vault|Mapa vivo do vault]]
- [[obsidian-vault/conversas/codex/INDEX|Índice automático dos chats do Codex]]
- [[obsidian-vault/templates/nota-conversa|Template de conversa]]
- [[obsidian-vault/templates/nota-diaria|Template de nota diária]]

## Tarefas executadas pelo Aside Browser

As tarefas do Aside Browser usam o projeto `builders-hub-main` e leem o contexto diretamente desta raiz. O histórico e as métricas de aprovação dessas tarefas permanecem no Aside; elas não são automaticamente convertidas pelo sincronizador legado do Codex.

Para decisões, mudanças de configuração ou tarefas relevantes, registre um resumo manual em `obsidian-vault/conversas/` e atualize a KB do cliente quando houver mudança de estado. Isso mantém o Obsidian como memória durável sem duplicar ou inventar métricas.
