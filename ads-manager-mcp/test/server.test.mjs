import test from 'node:test';
import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/client';
import { InMemoryTransport } from '@modelcontextprotocol/client';
import { createServer } from '../src/server.mjs';

test('registra as ferramentas Google e Meta com separação de segurança', async () => {
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  const server = createServer();
  await server.connect(serverTransport);
  const client = new Client({ name: 'test-client', version: '0.1.0' });
  await client.connect(clientTransport);
  const { tools } = await client.listTools();
  const names = new Set(tools.map((tool) => tool.name));
  for (const name of ['google_list_customer_accounts', 'google_get_metrics', 'google_pause_campaign', 'meta_list_businesses', 'meta_get_insights', 'meta_update_budget']) assert.ok(names.has(name), name);
  const read = tools.find((tool) => tool.name === 'google_list_customer_accounts');
  const write = tools.find((tool) => tool.name === 'google_pause_campaign');
  assert.equal(read.annotations.readOnlyHint, true);
  assert.equal(write.annotations.destructiveHint, true);
  await client.close();
  await server.close();
});
