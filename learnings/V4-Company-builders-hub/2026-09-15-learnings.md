---
type: learning
title: learning — V4-Company-builders-hub — 2026-09-15 — learnings
tags:
  - 'date:2026-09-15'
  - learning
  - 'repo:V4-Company-builders-hub'
---

{"skill":"setup-gbrain","type":"operational","key":"pglite-live-serve-lock","insight":"Quando gbrain serve está ativo, ele mantém o PGLite aberto; gbrain init, sources list e doctor CLI podem retornar pglite_busy. Manter o servidor e usar suas ferramentas, ou encerrar a sessão que o iniciou antes de executar comandos CLI que abrem o banco diretamente.","confidence":1,"source":"observed","ts":"2026-09-15T12:17:50.009Z","trusted":false}
{"skill":"sync-gbrain","type":"operational","key":"sync-preflight-live-serve","insight":"sync-gbrain interrompe antes do orchestrator quando detecta gbrain_local_status=broken-config/engine-locked; gbrain serve mantém o PGLite aberto e não deve ser encerrado à força durante a sessão atual.","confidence":1,"source":"observed","ts":"2026-09-15T12:27:02.372Z","trusted":false}
{"skill":"setup-gbrain","type":"operational","key":"pglite-busy-live-serve","insight":"gbrain 0.50.0.0 com config PGlite válido pode falhar em sources list com erro pglite_busy, retryable=true, reason=live_serve; é preciso localizar/encerrar o processo gbrain serve antes de reexecutar o setup, sem remover lock vivo.","confidence":10,"source":"observed","ts":"2026-09-15T12:48:39.152Z","trusted":false}
{"skill":"setup-gbrain","type":"operational","key":"reuse-default-pinned-source","insight":"Quando a fonte default já aponta para o mesmo worktree, gbrain recusa sobreposição mesmo com --force e não permite arquivar a fonte padrão; anexar default ao worktree via gbrain sources attach é a migração segura e preserva os dados.","confidence":10,"source":"observed","ts":"2026-09-15T13:21:22.588Z","trusted":false}
{"skill":"setup-gbrain","type":"operational","key":"everything-pack-provider-limit","insight":"gbrain-everything ativa fases code-aware, mas reindex-code ainda precisa de provider de embeddings; sem VOYAGE_API_KEY, OPENAI_API_KEY ou outro provider, o índice permanece textual e o call graph pode resolver zero edges.","confidence":10,"source":"observed","ts":"2026-09-15T13:21:22.652Z","trusted":false}
{"skill":"setup-gbrain","type":"operational","key":"dream-no-edges-with-empty-atoms","insight":"Após ativar gbrain-everything, extract_atoms fica disponível mas pode processar zero itens quando não há transcripts/páginas elegíveis; resolve_symbol_edges pode caminhar chunks e resolver 0 edges sem erro fatal. Embeddings continuam exigindo provider configurado.","confidence":10,"source":"observed","ts":"2026-09-15T13:25:20.011Z","trusted":false}
