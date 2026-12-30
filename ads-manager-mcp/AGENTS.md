# ads-manager-mcp

## Resumo

Servidor MCP local unificado para Google Ads e Meta Ads, usado pelo ChatGPT/Codex sem depender do navegador para operações normais. O projeto reaproveita a autenticação Google Ads existente e lê credenciais sensíveis do Chaves do macOS, sem armazená-las no repositório.

## Contexto

- **Objetivo:** oferecer ferramentas READ, WRITE e DESTRUCTIVE para consultar e gerenciar contas de anúncios.
- **Pessoas envolvidas:** Vitor Barbosa — proprietário e operador [não disponível em mais detalhe].
- **Status atual:** Google Ads funcional; Meta Ads autenticado e com consultas reais validadas; servidor registrado com 37 ferramentas.

## Dados e integrações

- **Google Ads:** OAuth existente em `Documents/Codex/.../google-ads-authorized-user.json`; Developer Token, MCC e demais segredos vêm do Chaves do macOS.
- **Meta Business Manager validado:** `602844304601169`.
- **Conta Meta validada:** Clínica Dr. Edson Campos — `act_1049992302674487` — BRL — `America/Sao_Paulo`.
- **Insights reais validados:** consulta de 30 dias pela ferramenta `meta_get_insights`.
- **Segredos:** nunca registrar access token, Developer Token, client secret ou refresh token em arquivos, logs ou respostas.

## Processos

- Instalar dependências: `npm install`.
- Testar: `npm test`.
- Inspecionar o catálogo MCP: `npm run inspect`.
- Iniciar via stdio: `npm start`.
- O stdout é reservado ao protocolo MCP; logs devem ir para stderr.

## Segurança operacional

- Ferramentas READ são somente leitura e não exigem confirmação.
- Ferramentas WRITE exigem `confirm=true`; `execute=false` mantém o fluxo em preview.
- Ferramentas DESTRUCTIVE têm anotação adicional e exigem entidade explicitamente identificada.
- Não executar alterações reais em campanhas, orçamento ou status durante testes sem pedido explícito.

## Registro da operação Meta — 2026-09-08

- Conta auditada: Clínica Dr. Edson Campos (`act_1049992302674487`).
- Anúncio alterado: `[VIDEO DR JULIO] [DORES ARTICULAR] — Cópia` (`120248761847060553`), criativo `716006944423358`.
- Pelo editor do Meta Ads, foram desativados `Melhorias no texto` e `Comentários relevantes`.
- A interface confirmou `Aprimoramentos de criativo Advantage+ (0/4)` e `Aprimoramentos essenciais (0/4)`, depois exibiu `Anúncio atualizado`.
- O anúncio permaneceu ativo; nenhuma campanha, orçamento ou status foi alterado.
- Os demais criativos com configurações disponíveis já estavam desligados. Três posts promovidos do Instagram não expuseram `creative_features_spec` pela API e não foram alterados às cegas.

## Limitação conhecida da Meta API

A Graph API aceita a requisição de atualização do criativo existente, mas não persiste `degrees_of_freedom_spec` nesse caso; a releitura pode continuar mostrando `OPT_IN` mesmo após a alteração confirmada no editor do Ads Manager. A ferramenta `meta_disable_automatic_creative_features` permanece como preview/auditoria e bloqueia execução pela API para evitar falso sucesso.

## Decisões e pendências

- A operação de desativar aprimoramentos existentes deve usar o editor do Ads Manager até existir um endpoint suportado para essa alteração.
- [A CONFIRMAR] Verificar periodicamente se a Meta passou a refletir essa configuração na Graph API.
- [A CONFIRMAR] Completar testes READ adicionais de contas Google e Meta conforme novas contas forem vinculadas.

## Quando trabalhar neste projeto

- Leia este arquivo e `README.md` antes de alterar integrações.
- Preserve autenticações, MCCs, IDs e configurações locais já existentes.
- Comece por ferramentas READ e nunca exponha segredos.
- Após mudanças, rode `npm test` e `npm run inspect`.
