---
name: designer-video
description: Cria e audita vídeos criativos em Remotion (React + TypeScript) — do briefing ao render, e do vídeo funcional ao nível de produção. Glassmorphism dark, motion premium, áudio sincronizado. Cobre qualquer formato (16:9 institucional, 9:16 Reels/Stories, 1:1 feed). Use para montar um criativo novo, para "deixar o vídeo 100%", ou para diagnosticar copy, consistência de dados, timing, hierarquia visual e áudio de uma animação existente.
area: designer
author: Vitor Barbosa
version: 2.0.0
triggers:
  - "criar criativo"
  - "montar vídeo"
  - "novo criativo"
  - "criar animação"
  - "vídeo para"
  - "criativo para"
  - "fazer vídeo"
  - "polir vídeo"
  - "deixar o vídeo 100%"
  - "revisar animação"
---

# designer-video

Skill end-to-end para vídeos criativos em Remotion. Do briefing ao arquivo renderizado — e da animação funcional à qualidade de produção.

## Dois modos de entrada

| Modo | Quando | Onde começa |
|------|--------|-------------|
| **Criar** | Vídeo novo do zero | Fase 1 (briefing) |
| **Polir** | Já existe animação rodando e o usuário quer "deixar 100%" | Fase 6 direto |

Se o usuário chegar com um projeto Remotion existente pedindo melhoria, **pule direto pra Fase 6** e leia `references/auditoria-polish.md` — não refaça o briefing.

## Fluxo obrigatório

```
FASE 1 — Briefing único (coleta tudo de uma vez)
FASE 2 — Plano de cenas (validar antes de codar)
FASE 3 — Scaffold do projeto
FASE 4 — Construção cena a cena
FASE 5 — Áudio e sincronismo
FASE 6 — Auditoria, polish e render  → references/auditoria-polish.md
```

---

## FASE 1 — Briefing único

**Execute UMA pergunta composta** para capturar tudo sem idas e vindas:

```
Para montar o criativo, preciso de:

1. **Cliente/Projeto** — nome e setor
2. **Objetivo** — o que o vídeo deve fazer? (gerar lead, apresentar produto, credencial, etc.)
3. **Formato** — 16:9 institucional | 9:16 Reels/Stories | 1:1 feed quadrado
4. **Duração** — curto (15s) | médio (30s) | longo (45-60s)
5. **Mensagem central** — a frase ou ideia que NÃO pode ficar de fora
6. **Tom** — premium dark (Salesforce/HubSpot style) | vibrante colorido | clean minimalista | urgente/direto
7. **Dados/métricas** — números que o cliente quer mostrar (anos de mercado, clientes, taxas, resultados)
8. **Áudio** — tem arquivos (música, narração, SFX)? Ou gera sem áudio por enquanto?
9. **Projeto Remotion existente?** — sim (informe o path) | não (scaffold do zero)
10. **Referência visual** — algum site, app ou vídeo que inspire o estilo?
```

Aguarde a resposta antes de qualquer código.

---

## FASE 2 — Plano de cenas

Com base no briefing, monte e apresente o plano de cenas para aprovação:

### Template de plano

```
## Plano de cenas — [Cliente] | [Formato] | [Duração]

| # | Cena | Frames (30fps) | Duração | Tema | Acent |
|---|------|---------------|---------|------|-------|
| 1 | OpeningScene | 0–[X] | Xs | Hook: "[frase impactante]" | blue |
| 2 | PainScene | [X]–[Y] | Xs | [problemas do público] | purple/red |
| 3 | SolutionScene | [Y]–[Z] | Xs | [proposta de valor] | blue |
| 4 | ProofScene | [Z]–[W] | Xs | [dados/credenciais] | green/purple |
| 5 | FinalScene | [W]–[total] | Xs | CTA | blue |

**Total:** [total] frames = [duração]s @ 30fps
**Resolução:** [1920×1080 | 1080×1920 | 1080×1080]
```

### Regras de timing por formato

**16:9 institucional (45-60s):**
- Opening: 7s (210f) — hook visual forte
- Pain/Problema: 8s (240f) — 3-4 cards
- Solução: 5s (150f) — money shot
- Benefícios: 10s (300f) — 3 cards
- Prova/Credencial: 7s (210f) — números, anos, clientes
- Resultado: 4s (120f) — métricas de ROI
- Final CTA: 7s (210f) — botão + tagline

**9:16 Reels/Stories (15-30s):**
- Hook (0-3s): headline + visual impactante
- Corpo (3-20s): 2-3 pontos máximo, rápidos
- CTA (últimos 5s): direto ao ponto

**1:1 Feed (15-30s):**
- Idêntico ao 9:16 mas com safe zones laterais de 5%

**Aguarde aprovação do plano antes de codar qualquer cena.**

---

## FASE 3 — Scaffold do projeto

### Se projeto Remotion ainda não existe

```bash
# Na pasta do cliente
mkdir [cliente]-animation && cd [cliente]-animation
npx create-video@latest . --template=hello-world
npm install
```

Depois substituir todo o conteúdo gerado pela estrutura padrão abaixo.

### Estrutura de arquivos obrigatória

```
src/
  tokens.ts          ← design system completo
  index.ts           ← registra composição
  Root.tsx           ← root do Remotion
  Composition.tsx    ← timeline e áudio
  scenes/
    OpeningScene.tsx
    [outras cenas].tsx
  components/
    Background.tsx
    SceneFade.tsx
    PremiumCard.tsx  ← card reutilizável de dados
    LightSweep.tsx   ← efeito de luz
    [outros].tsx
public/
  [audio files]
AGENTS.md            ← documentação do projeto
```

### tokens.ts padrão (adaptar accent colors ao cliente)

```typescript
export const COLOR = {
  bg0: "#080c18", bg1: "#0c1224", bg2: "#0f1830",
  s1: "rgba(255,255,255,0.04)", s2: "rgba(255,255,255,0.07)", s3: "rgba(255,255,255,0.11)",
  b1: "rgba(255,255,255,0.07)", b2: "rgba(255,255,255,0.12)", b3: "rgba(255,255,255,0.20)",
  // Brand — CUSTOMIZAR POR CLIENTE:
  blue: "#3B82F6", blueD: "#1D4ED8",
  cyan: "#06B6D4", green: "#10B981",
  purple: "#8B5CF6", amber: "#F59E0B", red: "#EF4444",
  t1: "#F8FAFC",
  t2: "rgba(248,250,252,0.65)",
  t3: "rgba(248,250,252,0.38)",
  t4: "rgba(248,250,252,0.22)",
};

export const FONT = {
  family: "system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif",
  xs: 12, sm: 14, base: 16, md: 18, lg: 22, xl: 28,
  "2xl": 36, "3xl": 48, "4xl": 64, "5xl": 80, "6xl": 100,
  regular: 400, medium: 500, semibold: 600, bold: 700, black: 900,
};

export const SHADOW = {
  sm: "0 1px 3px rgba(0,0,0,0.4)",
  md: "0 4px 16px rgba(0,0,0,0.5)",
  lg: "0 8px 32px rgba(0,0,0,0.6)",
  xl: "0 16px 56px rgba(0,0,0,0.7)",
  glow: (color: string) => `0 0 24px ${color}40, 0 0 8px ${color}30`,
};

export const RADIUS = { sm: 8, md: 12, lg: 16, xl: 24, full: 9999 };

export const SPRING = {
  snap:   { damping: 22, stiffness: 180, mass: 0.7 },
  title:  { damping: 20, stiffness: 140, mass: 0.85 },
  hero:   { damping: 18, stiffness: 100, mass: 1.1 },
  micro:  { damping: 28, stiffness: 280, mass: 0.5 },
  bounce: { damping: 14, stiffness: 160, mass: 0.8 },
};
```

---

## FASE 4 — Construção cena a cena

### Padrão de cada cena

```tsx
export const NomeCena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Springs com delay escalonado
  const pEl1 = spring({ frame: frame - 10, fps, config: SPRING.title });
  const pEl2 = spring({ frame: frame - 20, fps, config: SPRING.title });

  // 2. Helper de animação reutilizável dentro da cena
  const mk = (p: number) => ({
    opacity: interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
    transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
  });

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", fontFamily: FONT.family }}>
      <Background accentHue="blue" />
      {/* conteúdo */}
    </div>
  );
};
```

### Componentes obrigatórios a criar

**Background.tsx** — fundo glassmorphism com orb de luz:
```tsx
export const Background: React.FC<{ accentHue: keyof typeof HUE_MAP }> = ({ accentHue }) => {
  const HUE_MAP = { blue: COLOR.blue, cyan: COLOR.cyan, green: COLOR.green, purple: COLOR.purple, amber: COLOR.amber, red: COLOR.red };
  const color = HUE_MAP[accentHue];
  return (
    <div style={{ position: "absolute", inset: 0, background: COLOR.bg0, overflow: "hidden" }}>
      <div style={{
        position: "absolute", top: "20%", right: "15%",
        width: 600, height: 600,
        background: `radial-gradient(circle, ${color}18 0%, transparent 70%)`,
        borderRadius: "50%",
        filter: "blur(40px)",
      }} />
    </div>
  );
};
```

**SceneFade.tsx** — wrapper de fade para todas as cenas:
```tsx
interface SceneFadeProps {
  fadeInFrames?: number; fadeOutFrames?: number;
  durationInFrames: number; children: React.ReactNode;
}
export const SceneFade: React.FC<SceneFadeProps> = ({ fadeInFrames = 10, fadeOutFrames = 10, durationInFrames, children }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame,
    [0, fadeInFrames, durationInFrames - fadeOutFrames, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};
```

**PremiumCard.tsx** — card de dados reutilizável (copiar do projeto Multidados — já está production-ready).

**LightSweep.tsx** — efeito de luz horizontal para cenas de destaque:
```tsx
export const LightSweep: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [startFrame, startFrame + duration], [-20, 120], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 10 }}>
      <div style={{
        position: "absolute", top: 0, bottom: 0, width: "30%",
        left: `${x}%`,
        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent)",
        transform: "skewX(-15deg)",
      }} />
    </div>
  );
};
```

### Regras de construção

- Cada cena recebe o `frame` relativo ao início da cena (Remotion reseta ao entrar numa Sequence)
- Delays crescem de 10 em 10: `frame - 10`, `frame - 20`, `frame - 30`...
- Elemento mais importante: delay mínimo (10f). Elementos de apoio: delay maior (30f+)
- `PremiumCard` com `delay={14 + i * 10}` para cards — sempre com `i * 10` para sincronizar SFX depois
- Nunca usar valores hardcoded de cor, fonte ou sombra — sempre importar de `tokens.ts`

---

## FASE 5 — Áudio e sincronismo

### 5a — Transcrever narração com timestamps (OBRIGATÓRIO quando houver narração)

Antes de definir qualquer `from` de cena, transcreva o áudio com Whisper para pegar os segundos exatos de cada fala:

```bash
# Instalar Whisper se não tiver
pip3 install -q openai-whisper

# Transcrever com timestamps por segmento
python3 -c "
import whisper
model = whisper.load_model('base')
result = model.transcribe('public/narration.mp3', language='pt', word_timestamps=True, verbose=False)
for seg in result['segments']:
    print(f'[{seg[\"start\"]:.2f}s - {seg[\"end\"]:.2f}s] {seg[\"text\"].strip()}')
"
```

**Saída esperada:** cada linha mostra o intervalo de tempo e o texto dito naquele trecho. Exemplo real do projeto Multidados:
```
[0.00s - 6.68s] Se o CRM realmente organiza sua operação...
[7.00s - 10.80s] informação espalhada, processos manuais...
[14.32s - 17.84s] A multidados tem o CRM que se molda...
[25.68s - 29.82s] São mais de 39 anos estruturando operações...
[33.22s - 36.74s] Multidados, o CRM que organiza operações de verdade.
```

### 5b — Converter timestamps em frames absolutos

A narração começa no frame `NARRATION_OFFSET` (padrão: 12). Cada cena deve aparecer **10 frames antes** da fala correspondente (visual lidera áudio):

```
from_da_cena = (narration_time_seconds × fps) + NARRATION_OFFSET - 10
             = (narration_time × 30) + 12 - 10
             = (narration_time × 30) + 2
```

Exemplo (Multidados):
| Fala | Tempo áudio | Frame absoluto | `from` cena |
|---|---|---|---|
| "informação espalhada..." | 7.0s | 222 | **212** |
| "A Multidados tem o CRM..." | 14.32s | 442 | **432** |
| "São mais de 39 anos..." | 25.68s | 782 | **772** |
| "Multidados, o CRM..." | 33.22s | 1009 | **999** |

**dur de cada cena** = `from_proxima - from_atual + 10` (10 frames de overlap para o SceneFade).

Última cena: `dur = tempo_restante_confortavel` (geralmente 180-270 frames após o fim da narração).

### 5c — Template de Composition.tsx com áudio

```tsx
const SCENES = [
  { from: [FROM],  dur: [DUR], Scene: OpeningScene },
  // ... resto das cenas — from derivado dos timestamps da narração
];

// Overlap padrão entre cenas: 10 frames
// SFX de transição: 6 frames ANTES do from de cada cena
// Narração: sempre from={12} (visual lidera 12 frames)

export const MainComposition: React.FC = () => (
  <AbsoluteFill style={{ background: "#080c18" }}>
    <MusicTrack />
    <Sequence from={12}>
      <Audio src={staticFile("narration.mp3")} volume={1} />
    </Sequence>

    {/* Transições — from_cena - 6 */}
    {/* Card pops — from_cena + delay_do_card */}
    {/* SFX de sweep — from_cena + startFrame_do_LightSweep */}
    {/* CTA chime — from_finalScene + delay_do_pCta */}

    {SCENES.map(({ from, dur, Scene }, i) => (
      <Sequence key={i} from={from} durationInFrames={dur}>
        <SceneFade fadeInFrames={i === 0 ? 3 : 10} fadeOutFrames={i === SCENES.length - 1 ? 0 : 10} durationInFrames={dur}>
          <Scene />
        </SceneFade>
      </Sequence>
    ))}
  </AbsoluteFill>
);
```

### Cálculo de SFX — regras obrigatórias

Para card pops em qualquer cena com `delay={BASE + i * INTERVAL}`:
```
sfx_frame[i] = from_da_cena + BASE + (i * INTERVAL)
```
Exemplo: cena começa em 212, `delay={14 + i*10}`:
- Card 0: 212 + 14 = 226
- Card 1: 212 + 24 = 236
- Card 2: 212 + 34 = 246

**Nunca use intervalo de SFX diferente do intervalo de delay — causa drift.**

### Volumes de SFX (referência)

| SFX | Volume | Justificativa |
|-----|--------|---------------|
| sfx_transition | 0.30 → 0.22 (decrescente) | Atenção cansa no decorrer do vídeo |
| sfx_card | 0.20 → 0.18 (ligeiramente menor nas benefits) | |
| sfx_sweep | 0.15 → 0.13 | |
| sfx_cta | 0.28 | Chime final precisa chamar atenção |
| Música | 0 → 9% → 14% → 0 | Fade in na abertura, fade out nos últimos 5s |

---

## FASE 6 — Auditoria, polish e render

> **Auditoria completa:** para diagnóstico profundo (copy, consistência de dados, timing, hierarquia visual, áudio) com proposta de melhorias e aprovação do usuário, leia **`references/auditoria-polish.md`**. É também o ponto de entrada quando o usuário chega com um vídeo pronto pedindo pra "deixar 100%".
>
> O checklist abaixo é o passe rápido antes do render.

### Checklist de polish antes de renderizar

**Dados e copy:**
- [ ] Todos os números são consistentes entre cenas
- [ ] CTA da FinalScene alinhado com o objetivo (lead, contato, site)
- [ ] Tagline reflete o diferencial único do cliente

**Timing:**
- [ ] Cada cena tem duração suficiente para leitura confortável (testar em `npm start`)
- [ ] Narração sincronizada com os visuais (visual deve liderar ~12 frames)
- [ ] Fade out da última cena está desligado (`fadeOutFrames={0}`)

**Áudio:**
- [ ] SFX calculados com a fórmula correta (sem drift)
- [ ] Música tem fade out nos últimos 60 frames
- [ ] Narração não clippa (volume ≤ 1)

**Visual:**
- [ ] Todas as cenas usam `Background` com o acent correto
- [ ] `SceneFade` aplicado em todas as cenas via Composition
- [ ] Nenhum elemento cortado fora dos bounds (cuidado com padding < 48px em 16:9)

### Render

```bash
npm start           # Testar no browser primeiro
npm run render      # Renderiza out/[nome].mp4 (qualidade padrão)
npm run render:hq   # crf=18, para entrega final
```

### Atualizar AGENTS.md após concluir

Sempre criar/atualizar `AGENTS.md` na raiz do projeto com:
- Estrutura de cenas com frames absolutos
- Componentes principais e o que fazem
- Arquivos de áudio e seus papéis
- Pendências abertas

---

## Diagnóstico de delay e problemas de sync

### Delay no início do vídeo (~0.5s de preto antes de qualquer visual)

Três causas que se acumulam — verificar todas:

1. **`from: 2` em vez de `from: 0`** na primeira cena do SCENES array → muda para `from: 0`
2. **`fadeInFrames={6}`** no SceneFade da abertura → reduzir para `3`
3. **Spring delays grandes no primeiro elemento** da OpeningScene (`frame - 10`) → reduzir para `frame - 4`

Padrão correto para OpeningScene sem delay perceptível:
```tsx
const pEye  = spring({ frame: frame - 4,  fps, config: SPRING.snap  }); // primeiro elemento
const pH1   = spring({ frame: frame - 10, fps, config: SPRING.title }); // headline principal
const pH2   = spring({ frame: frame - 18, fps, config: SPRING.title });
const pSub  = spring({ frame: frame - 26, fps, config: SPRING.title }); // subtítulo
```

### Cena aparece segundos depois da narração mencionar o assunto

Causa: `from` da cena foi definido por estimativa, não pelos timestamps reais da narração.

**Fix:** transcrever com Whisper (ver FASE 5a) e recalcular todos os `from` com a fórmula:
```
from = (narration_time × 30) + 2
```

Depois recalcular `dur` de cada cena e todos os SFX. Não ajustar uma cena isoladamente — o drift costuma ser cumulativo (cada cena um pouco mais atrasada que a anterior).

### Checklist rápido de sync ao revisar um vídeo existente

1. `pip3 install -q openai-whisper` e transcrever o áudio
2. Mapear cada trecho para a cena correspondente
3. Calcular o `from` ideal com a fórmula
4. Comparar com o `from` atual — se diferença > 15 frames, corrigir
5. Após corrigir todos os `from`, recalcular `dur` (próximo_from - from_atual + 10)
6. Recalcular todos os SFX (transitions, card pops, sweeps, CTA)
7. Atualizar `durationInFrames` no Root.tsx com o novo total

---

## Casos especiais

### 9:16 Reels/Stories (1080×1920)

Mudanças no Root.tsx:
```tsx
<Composition width={1080} height={1920} fps={30} ... />
```

Layout das cenas: sempre `flexDirection: "column"`, padding lateral de 60px, headline máximo 3 linhas, métrica central grande (fontSize 80+), CTA ao fundo com margem-bottom de 120px (safe zone para botões nativos).

### Vídeo sem áudio

Omitir completamente o `<MusicTrack />` e todos os `<Audio>`. Não comentar — deletar. Sem SFX também (não calcular frames de pop).

### Cliente com identidade visual própria (cores da marca)

No `tokens.ts`, manter toda a estrutura mas substituir `COLOR.blue` pela cor primária da marca e `COLOR.cyan`/`COLOR.green` pelos secundários. Nunca colocar hex diretamente nas cenas — sempre via token.

---

## Referência rápida — projeto Multidados (template validado)

O projeto `/multidados-animation` é o template de referência para vídeos institucionais 16:9 de 45s. Sempre que criar um novo vídeo institucional nesse estilo:

1. Copie a estrutura de componentes (`Background`, `SceneFade`, `PremiumCard`, `LightSweep`)
2. Copie o `tokens.ts` e ajuste as cores accent do cliente
3. Adapte o `CRMDashboard` para o produto/dashboard do cliente (ou remova se não fizer sentido)
4. Siga o mesmo padrão de SCENES array no Composition.tsx

Isso economiza ~60% do tempo de construção.
