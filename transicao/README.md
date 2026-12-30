# Transição de projetos

Pacote preparado em 16/09/2026 para a próxima equipe enviar um projeto por vez à IA.

## Como usar

1. Escolha uma pasta em `projetos/`.
2. Envie a pasta inteira, preservando a estrutura.
3. Peça à IA para ler primeiro `AGENTS.md`, `CLAUDE.md`, `README.md`, `links.md` e `mission-control/`, quando existirem.
4. Depois, use `calls/`, `checkins/`, `docs/`, `campanhas/` e `relatorios/` como histórico e evidência.

## Projetos incluídos

| Projeto informado | Pasta | Situação do pacote |
|---|---|---|
| Hospi | `hospi` | KB + tracking e check-in adicional |
| Mega Pastel | `mega-pastel-gourmet` | KB + preview adicional |
| Espaço Glam | `espaco-glam` | KB + PDF de plano de mídia |
| Conectenvios | `conectenvios` | KB atual; credenciais removidas |
| Multidados TI | `multidados-ti` | KB + preview e material de LP |
| Molinos Odontologia | `molinos-odontologia` | KB |
| Deon | `deon` | KB |
| SOMAUTO | `som-auto` | KB + offboarding/check-in em PDF |
| JDL Assessoria | `jdl-assessoria` | KB + handoff e planilhas |
| Foxmir Telecom | `foxmir-telecom` | Conteúdo disponível é parcial |
| Gigabyte Informática | `gigabyte` | KB |
| Prime Assessoria | `prime-acessoria` | KB; nome da pasta preserva a grafia existente |
| IPQ | `ipq` | Nenhum arquivo de contexto encontrado |
| Chaguri | `chaguri-moveis-planejados` | KB + benchmark adicional |
| Kidland | `kidland` | KB + benchmark adicional |
| Casa Grande | `virabrequimcasagrande` | KB; nome preserva a empresa documentada |
| Porta 6 | `porta-6` | KB |
| Merchame | `merchan-me` | KB; nome preserva a grafia documentada |

## Ordem de transição

- **Frentes com maior volume de contexto:** Hospi, Mega Pastel, Espaço Glam, Conectenvios, Multidados TI, Deon, JDL, Kidland e MerchanMe.
- **Frentes com contexto suficiente para continuidade:** Molinos, SOMAUTO, Gigabyte, Prime, Chaguri, Casa Grande e Porta 6.
- **Frentes que exigem primeiro uma coleta complementar:** Foxmir e IPQ.

## Critério de cópia

A fonte principal foi `squads/ROI Wolves/clientes/`, que é a KB atual. Foram adicionados artefatos específicos existentes em `outputs/`, `output/`, `tmp/` e na raiz quando a relação com o projeto era inequívoca.

Não foram duplicadas as versões antigas de `_arquivo/`, para evitar conflito entre contextos. Arquivos `.env` e tokens de acesso não fazem parte do pacote; use apenas os `.env.example` quando presentes.
