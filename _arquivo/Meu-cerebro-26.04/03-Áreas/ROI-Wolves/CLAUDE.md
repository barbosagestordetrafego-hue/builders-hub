> ← [[HOME]] · [[ROI-Wolves/INDEX|ROI Wolves]] · [[ROI-Wolves/README|Squad]]

# Squad ROI WOLVES

## Membros
- Vitor Barbosa — Gestor de Tráfego
- Bianca — Account Manager
- Josue — Designer
- Nathan — Account Manager (suporte)
- Samuel — Coordenador (suporte)

## Clientes
- 2mg
- emagrecentro
- galli
- jf-fisioterapia
- multidados-ti
- pincel-atomico
- vimase

## Acordos e processos
Nada documentado ainda — adicione em docs/.

## Sprint Growth — Reuniões de Squad

Reuniões periódicas onde o squad discute todos os projetos juntos. Ficam em `sprint-growth/`.

### Estrutura
```
sprint-growth/
  calls/     → transcrições brutas (ex: 2026-05-09-sprint-growth.md)
  reviews/   → notas processadas com o que foi distribuído para cada cliente
```

### Convenção de nome de arquivo
`YYYY-MM-DD-sprint-growth.md` — ex: `2026-05-09-sprint-growth.md`

### Fluxo quando o usuário colar uma transcrição de sprint growth
1. Salvar o transcript bruto em `sprint-growth/calls/YYYY-MM-DD-sprint-growth.md`
2. Ler o transcript e identificar quais clientes foram mencionados
3. Para cada cliente mencionado, extrair os pontos relevantes e salvar em:
   - `clientes/{cliente}/checkins/YYYY-MM-DD-sprint-growth-notas.md`
4. Criar um review resumido em `sprint-growth/reviews/YYYY-MM-DD-review.md` indicando o que foi distribuído para cada cliente
5. Perguntar ao usuário se quer atualizar o mission-control de algum cliente com base nas notas

### Clientes ativos (para identificação no transcript)
- `2mg` — menções: 2MG, 2 MG
- `emagrecentro` — menções: Emagrecentro
- `galli` — menções: Galli
- `jf-fisioterapia` — menções: JF, JF Fisioterapia
- `multidados-ti` — menções: Multidados, Multidados TI
- `pincel-atomico` — menções: Pincel, Pincel Atômico (**CRÍTICO**)
- `vimase` — menções: Vimase

## Reunioes Internas — Comitês e reuniões internas do squad

Reuniões internas (comitês de operações, alinhamentos de time, retrospectivas) ficam em `Reunioes Internas/`.

### Convenção de nome de arquivo
`{Tipo de Reuniao} DD.MM.AA.md` — ex: `Comite de operações 11.05.26.md`

### Fluxo quando o usuário salvar uma reunião interna
1. Ler o transcript/notas da reunião
2. Identificar quais projetos ou clientes foram mencionados
3. Para cada projeto/cliente mencionado, extrair os pontos relevantes e salvar em:
   - Cliente: `clientes/{cliente}/docs/YYYY-MM-DD-notas-reuniao-interna.md`
   - Outro projeto/área: pasta correspondente no squad
4. Perguntar ao usuário se quer atualizar o mission-control de algum cliente com base nas notas

## Notas Importantes
- Cliente crítico: pincel-atomico (necessita OKRs claras e visibilidade de MQL/SQL)
- Quando trabalhar com um cliente, entre em `clientes/{cliente}/` e leia o CLAUDE.md do cliente primeiro
- Sprint growth: transcrição vai em `sprint-growth/calls/`, distribuição vai para `clientes/{cliente}/checkins/`
