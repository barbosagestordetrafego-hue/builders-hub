/**
 * Testes pra skill gt-puxa-dados-consolidados
 *
 * Rodar com: npm test -- gt-puxa-dados-consolidados
 */

import { run } from '../index';
import { validateClient, listClients } from '../utils/validation';
import { calculateSummary, detectAnomalies } from '../utils/consolidate';
import type { ConsolidationParams, SummaryMetrics } from '../types';

describe('gt-puxa-dados-consolidados', () => {
  /**
   * Testes de validação
   */
  describe('Validação', () => {
    it('deve validar cliente existente', async () => {
      const name = await validateClient('pincel-atomico');
      expect(name).toBeTruthy();
      expect(name).toContain('Pincel');
    });

    it('deve rejeitar cliente inexistente', async () => {
      const name = await validateClient('cliente-inexistente');
      expect(name).toBeNull();
    });

    it('deve listar todos os 14 clientes', () => {
      const clients = listClients();
      expect(clients.length).toBe(14);
      expect(clients[0]).toHaveProperty('slug');
      expect(clients[0]).toHaveProperty('name');
    });
  });

  /**
   * Testes de consolidação
   */
  describe('Consolidação', () => {
    it('deve consolidar dados para Pincel Atômico', async () => {
      const params: ConsolidationParams = {
        client_slug: 'pincel-atomico',
        days: 30,
        sources: ['meta', 'google', 'ga4'],
        format: 'json',
      };

      const result = await run(params);

      expect(result.success).toBe(true);
      expect(result.data).toBeDefined();
      expect(result.data?.client).toBe('Pincel Atômico');
      expect(result.data?.period.days).toBe(30);
      expect(result.metadata.duration_ms).toBeGreaterThan(0);
    });

    it('deve suportar período de 15 dias', async () => {
      const params: ConsolidationParams = {
        client_slug: 'galli',
        days: 15,
      };

      const result = await run(params);

      expect(result.success).toBe(true);
      expect(result.data?.period.days).toBe(15);
    });

    it('deve suportar período de 90 dias', async () => {
      const params: ConsolidationParams = {
        client_slug: 'multidados-ti',
        days: 90,
      };

      const result = await run(params);

      expect(result.success).toBe(true);
      expect(result.data?.period.days).toBe(90);
    });

    it('deve consolidar apenas fontes selecionadas', async () => {
      const params: ConsolidationParams = {
        client_slug: 'pincel-atomico',
        sources: ['meta', 'ga4'],
      };

      const result = await run(params);

      expect(result.success).toBe(true);
      expect(result.data?.consolidated.meta_ads).toBeDefined();
      expect(result.data?.consolidated.ga4).toBeDefined();
      expect(result.data?.consolidated.google_ads).toBeUndefined();
    });
  });

  /**
   * Testes de cálculos
   */
  describe('Cálculos', () => {
    it('deve calcular resumo corretamente', () => {
      const consolidated = {
        meta_ads: {
          status: 'OK' as const,
          spend: 1000,
          impressions: 50000,
          clicks: 1000,
          cpc: 1,
          cpm: 20,
          conversions: 100,
          conversion_rate: 10,
          roas: 2,
        },
        google_ads: {
          status: 'OK' as const,
          spend: 1500,
          impressions: 40000,
          clicks: 1200,
          cpc: 1.25,
          cpm: 37.5,
          conversions: 150,
          conversion_rate: 12.5,
          roas: 2.5,
        },
      };

      const summary = calculateSummary(consolidated);

      expect(summary.total_spend).toBe(2500);
      expect(summary.total_conversions).toBe(150); // Maior dos dois
      expect(summary.roas).toBeGreaterThan(0);
      expect(summary.cost_per_conversion).toBeGreaterThan(0);
    });

    it('deve detectar ROAS baixo', () => {
      const summary: SummaryMetrics = {
        total_spend: 1000,
        total_conversions: 100,
        total_revenue: 1200,
        roas: 1.2,
        cost_per_conversion: 10,
        cost_per_lead: 10,
      };

      const anomalies = detectAnomalies(summary);

      expect(anomalies.length).toBeGreaterThan(0);
      expect(anomalies[0]).toContain('ROAS baixo');
    });

    it('deve detectar ROAS excelente', () => {
      const summary: SummaryMetrics = {
        total_spend: 1000,
        total_conversions: 500,
        total_revenue: 12000,
        roas: 12,
        cost_per_conversion: 2,
        cost_per_lead: 2,
      };

      const anomalies = detectAnomalies(summary);

      expect(anomalies.length).toBeGreaterThan(0);
      expect(anomalies[0]).toContain('excelente');
    });
  });

  /**
   * Testes de formato de output
   */
  describe('Output', () => {
    it('deve retornar JSON válido', async () => {
      const params: ConsolidationParams = {
        client_slug: 'pincel-atomico',
        format: 'json',
      };

      const result = await run(params);

      expect(result.success).toBe(true);
      expect(result.data).toBeDefined();

      // Validar estrutura
      expect(result.data).toHaveProperty('client');
      expect(result.data).toHaveProperty('squad');
      expect(result.data).toHaveProperty('period');
      expect(result.data).toHaveProperty('consolidated');
      expect(result.data).toHaveProperty('summary');
    });

    it('deve incluir metadados de execução', async () => {
      const params: ConsolidationParams = {
        client_slug: 'galli',
      };

      const result = await run(params);

      expect(result.metadata).toHaveProperty('executed_at');
      expect(result.metadata).toHaveProperty('duration_ms');
      expect(result.metadata).toHaveProperty('format');
    });
  });

  /**
   * Testes de erro
   */
  describe('Tratamento de erro', () => {
    it('deve retornar erro para cliente inexistente', async () => {
      const params: ConsolidationParams = {
        client_slug: 'cliente-fake',
      };

      const result = await run(params);

      expect(result.success).toBe(false);
      expect(result.error).toBeDefined();
      expect(result.data).toBeUndefined();
    });
  });
});
