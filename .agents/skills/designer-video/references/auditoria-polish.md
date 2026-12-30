
# designer-video-polish

Skill de polish profissional para animações Remotion. Transforma um vídeo funcional em vídeo de produção.

## Quando usar

- Vídeo está pronto mas "falta alguma coisa"
- Antes de renderizar a versão final
- Após mudança de contexto / chat — recarrega o estado e continua de onde parou
- Quando o usuário quer "deixar 100%"

## Protocolo de execução

### FASE 1 — Reconhecimento do projeto (sempre começa aqui)

1. Leia `AGENTS.md` ou `CLAUDE.md` na raiz do projeto para entender estrutura, cenas e pendências
2. Leia `src/Composition.tsx` para mapear o timeline completo (frames absolutos de cada cena)
3. Leia `src/tokens.ts` para o design system vigente
4. Liste todos os arquivos em `src/scenes/` e `src/components/`
5. Leia TODAS as cenas (não pule nenhuma)

### FASE 2 — Auditoria estruturada em 5 dimensões

Execute o diagnóstico em cada dimensão e liste findings com severidade:

#### A. Consistência de dados e copy
- Números/métricas contradizem entre cenas? (ex: "39+ anos" em uma cena e "40+ anos" em outra)
- Nomes de empresa/produto consistentes?
- Percentuais e estatísticas plausíveis e coerentes com o setor?
- Textos de CTA alinhados com o tom geral?

#### B. Hierarquia visual e layout
- Fontes seguem a escala do design system (tokens.ts)?
- Espaçamentos consistentes entre cenas equivalentes?
- Elementos de destaque (métrica, headline) com peso visual adequado?
- Cards com glassmorphism aplicado corretamente (borders, shadows, backgrounds)?
- Acent colors condizentes com o tom emocional da cena?

#### C. Timing e ritmo
- Cenas têm duração proporcional ao conteúdo? (cenas simples não ficam longas demais)
- Delays de animação permitem leitura confortável do conteúdo?
- Sobreposição entre cenas (fade in/out) está coerente nos SCENES do Composition.tsx?
- Última cena tem tempo suficiente para o CTA "assentar"?

#### D. Animações e motion
- Springs usam os presets de tokens.ts ou definem custom sem justificativa?
- Elementos entram antes de serem legíveis? (delay muito curto)
- Efeitos de bounce/pulse estão sutis ou exagerados?
- LightSweep e outros efeitos atmosféricos estão balanceados?

#### E. Áudio e sincronismo
- Volumes de SFX são decrescentes ao longo do vídeo? (atenção cansa)
- Transições de cena (sfx_transition) estão alinhadas com os frames de corte?
- Card pops (sfx_card) batem nos delays corretos das animações?
- Música tem fade out suave antes do último frame?

### FASE 3 — Apresentação dos findings

Apresente em tabela organizada por severidade:

| # | Severidade | Dimensão | Achado | Arquivo:linha |
|---|-----------|----------|--------|--------------|
| 1 | 🔴 Bug | Dados | "39+" em CredentialScene vs "40+" em FinalScene | FinalScene.tsx:77 |
| 2 | 🟠 Impacto alto | Copy | ... | |
| 3 | 🟡 Impacto médio | Visual | ... | |
| 4 | 🟢 Refinamento | Motion | ... | |

Severidades:
- 🔴 **Bug** — inconsistência factual, erro de número, texto quebrado
- 🟠 **Impacto alto** — mudança que eleva clareza ou persuasão do vídeo
- 🟡 **Impacto médio** — melhora visual ou rítmica perceptível
- 🟢 **Refinamento** — detalhe de polish profissional

### FASE 4 — Implementação

Pergunte ao usuário:
> "Encontrei X findings. Quer que eu aplique todos de uma vez, ou prefere revisar um a um?"

**Opção A — Aplicar todos:** Aplique começando pelos 🔴 Bug, depois 🟠, depois 🟡, depois 🟢. Mostre diff resumido após cada arquivo editado.

**Opção B — Um a um:** Para cada finding, mostre:
```
[Finding #N — Severidade]
Problema: <descrição>
Arquivo: <caminho:linha>
Mudança proposta:
  ANTES: <código atual>
  DEPOIS: <código novo>
Aplicar? (s/n)
```

### FASE 5 — Verificação final

Após todas as edições:
1. Liste todos os arquivos modificados
2. Sugira rodar `npm start` para conferir visualmente
3. Se houve mudança de timing, alerte para verificar sync com narração
4. Atualize `AGENTS.md` removendo itens da seção Pendências que foram resolvidos

## Regras de ouro

- **Nunca invente métricas** — só ajuste consistência entre cenas existentes; se uma métrica for duvidosa, sinaliza mas não muda sem confirmação
- **Frames absolutos** — qualquer mudança de timing usa frames absolutos e atualiza Composition.tsx corretamente
- **Design system first** — use sempre tokens de `tokens.ts`; não crie valores hardcoded que já existem como token
- **Dupla checagem de overlap** — quando mover o `from` de uma cena, verifique se a cena anterior ainda tem fade-out suficiente
- **Preserve o áudio** — mudança de frames de cena implica revisar todos os `<Sequence from={...}>` de SFX relacionados

## Exemplo de finding de bug confirmado neste projeto

**Bug #1 — Inconsistência "39+ anos" vs "40+ anos"**
- `CredentialScene.tsx`: contador animado vai até `39` e exibe "39+ anos de mercado"
- `FinalScene.tsx:77`: badge exibe "40+ anos"
- Correção: alinhar para o mesmo número. Se a empresa tem 39 anos, corrigir FinalScene para "39+ anos". Se tem 40, corrigir CredentialScene para contar até 40.
- **Perguntar ao usuário** antes de aplicar qual número é o correto.

## Contexto do projeto Multidados (precarregado)

Quando o projeto for `/multidados-animation`:
- É uma animação institucional de CRM para Multidados TI
- Argumento central: "O CRM que se molda à empresa, não o contrário"
- 7 cenas, ~44s, glassmorphism dark, estilo Salesforce/HubSpot
- Pendência conhecida: "Narrativa por Persona" (slide de estratégia, não o vídeo)
- Sempre conferir consistência das credenciais: anos de mercado, nº de clientes, estados, retenção
