# Revenue Retention OS — MVP do Protocolo T

Data: 2026-09-21

## Decisão

Implementado o primeiro slice executável em repositório standalone: `/Users/vitorbarbosa/Documents/revenue-retention-os`.

O produto começa pela restrição dominante de renovação e mede sucesso por `paid_revenue_recovered`, exigindo ação registrada, pagamento confirmado e contrato vinculado. O painel não envia mensagens automaticamente.

## Entregue

- painel operacional com filas de renovações, leads, nutrição, pagamentos e dados faltantes;
- classificação determinística de leads e rota de revisão humana;
- demonstração de receita atribuível com regra de pagamento confirmado;
- regras e self-check de qualificação, receita e importação CSV;
- adaptador read-only DataCrazy com timeout, paginação, retries e segredo por ambiente;
- schema relacional inicial multi-workspace em `db/schema.sql`;
- contrato técnico e project brain no app standalone.

## Limite atual

O painel está em modo demonstração até configurar `DATABASE_URL` e `DATACRAZY_API_TOKEN`. A confirmação financeira continua manual/CSV no primeiro ciclo. A integração persistida e o onboarding real da conta são o próximo slice.

## Verificação

- `npm test` passou;
- `npm run lint` passou;
- `npm run build` passou.

## Backlinks

- [[2026-09-21-retomada-revenue-retention-os]]
- [[2026-09-13-sistema-receita-retencao-personal]]
