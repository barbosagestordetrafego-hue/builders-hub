#!/usr/bin/env node

/**
 * CLI para gt-puxa-dados-consolidados
 *
 * Uso:
 *   npx ts-node cli.ts --client pincel-atomico --days 30 --format json
 *   npx ts-node cli.ts --client galli --sources meta,google,ga4
 */

import { run } from './index';
import type { ConsolidationParams, OutputFormat } from './types';
import { validateParams } from './utils/validation';

async function main() {
  // Parse args
  const args = process.argv.slice(2);
  const params: ConsolidationParams = {
    client_slug: '',
    days: 30,
    sources: ['meta', 'google', 'ga4', 'growth_pack'],
    format: 'json',
  };

  let i = 0;
  while (i < args.length) {
    if (args[i] === '--client') {
      params.client_slug = args[i + 1];
      i += 2;
    } else if (args[i] === '--days') {
      params.days = parseInt(args[i + 1]) as 15 | 30 | 90;
      i += 2;
    } else if (args[i] === '--sources') {
      params.sources = args[i + 1].split(',') as any[];
      i += 2;
    } else if (args[i] === '--format') {
      params.format = args[i + 1] as OutputFormat;
      i += 2;
    } else {
      i++;
    }
  }

  // Validar params
  if (!validateParams(params)) {
    console.error('\n❌ Parâmetros inválidos. Use:');
    console.error('  npx ts-node cli.ts --client <slug> [--days 15|30|90] [--format json|markdown|csv|html]\n');
    process.exit(1);
  }

  console.log(`\n🚀 Consolidando dados...\n`);

  try {
    const result = await run(params);

    if (result.success) {
      console.log('\n✅ Consolidação concluída com sucesso!\n');
      console.log(JSON.stringify(result.data, null, 2));
      console.log(`\n⏱️  Tempo total: ${result.metadata.duration_ms}ms\n`);
    } else {
      console.error('\n❌ Erro durante consolidação:');
      console.error(result.error);
      process.exit(1);
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
    console.error('\n❌ Erro fatal:', errorMessage);
    process.exit(1);
  }
}

main();
