import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const transport = new StdioClientTransport({ command: process.execPath, args: ['src/server.mjs'], cwd: new URL('..', import.meta.url).pathname });
const client = new Client({ name: 'ads-manager-mcp-inspector', version: '0.1.0' });
await client.connect(transport);
const result = await client.listTools();
console.log(JSON.stringify({ server: 'ads-manager-mcp', toolCount: result.tools.length, tools: result.tools.map((tool) => tool.name) }, null, 2));
await transport.close();
