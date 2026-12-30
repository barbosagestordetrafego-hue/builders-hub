# ads-manager-mcp

Servidor MCP local unificado para Google Ads e Meta Ads.

## O que foi reaproveitado

- Google Ads OAuth autorizado existente em `Documents/Codex/.../google-ads-authorized-user.json`.
- Developer Token e MCC existentes no Chaves do macOS, usados pelo MCP oficial `google-ads-mcp`.
- API Google Ads REST, substituindo operações normais de navegador.
- Meta permanece opcional: o servidor sobe e registra as ferramentas, mas retorna uma mensagem clara enquanto `META_ACCESS_TOKEN` não estiver configurado.

## Executar

```bash
npm install
npm test
npm run inspect
npm start
```

O stdout é reservado para o protocolo MCP; logs vão para stderr.

## Segurança

As ferramentas READ são somente leitura. Todas as ferramentas WRITE exigem `confirm=true`; sem `execute=true` fazem apenas `validateOnly`/preview quando a API oferece esse modo. Pausar campanha é marcado como DESTRUCTIVE. O servidor nunca retorna tokens, client secrets ou refresh tokens.

## Integração local com Codex

O arquivo global do Codex pode iniciar este servidor com:

```toml
[mcp_servers.ads-manager-mcp]
command = "/opt/homebrew/bin/node"
args = ["/Users/vitorbarbosa/Documents/builders-hub-main/ads-manager-mcp/src/server.mjs"]
startup_timeout_sec = 60
tool_timeout_sec = 120
```

Depois de alterar a configuração, reinicie o Codex para o catálogo de ferramentas ser recarregado.
