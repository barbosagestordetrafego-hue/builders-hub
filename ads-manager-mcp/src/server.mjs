import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { registerGoogleTools } from './google/tools.mjs';
import { registerMetaTools } from './meta/tools.mjs';

export function createServer() {
  const server = new McpServer(
    { name: 'ads-manager-mcp', version: '0.1.0' },
    { instructions: 'Servidor unificado de Ads. Comece sempre pelas ferramentas READ. Ferramentas WRITE exigem confirm=true e execute=true; ferramentas DESTRUCTIVE devem ser usadas somente após o usuário identificar explicitamente a entidade.' },
  );
  registerGoogleTools(server);
  registerMetaTools(server);
  return server;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.error('[ads-manager-mcp] iniciando servidor stdio');
  void serveStdio(createServer);
}
