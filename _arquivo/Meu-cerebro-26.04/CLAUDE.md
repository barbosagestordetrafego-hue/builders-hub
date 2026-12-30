# Instruções para Claude Code

## Quem sou eu
Profissional focado em trabalho e projetos. Este vault é meu sistema de gestão de conhecimento e projetos.

## Estrutura do Vault
- 00-Inbox: ideias novas e capturas rápidas
- 01-Diário: notas diárias no formato YYYY-MM-DD.md
- 02-Projetos: projetos ativos com prazos
- 03-Áreas: responsabilidades contínuas
- 04-Recursos: material de referência
- 05-Arquivo: projetos concluídos e material inativo
- Templates: modelos de notas

## Regras de Operação
1. Nunca sobrescreva notas do diário sem permissão explícita
2. Novas ideias vão para 00-Inbox a menos que eu diga onde colocar
3. Use os templates da pasta Templates ao criar novas notas
4. Sempre use português brasileiro
5. Ao criar notas, adicione tags no frontmatter YAML
6. Use [[backlinks]] para conectar notas relacionadas

## Preferências
- Seja direto e objetivo
- Quando buscar algo, procure no vault antes de ir à internet
- Ao criar projetos, use o template Templates/projeto.md

## Comandos Personalizados

### /hoje
1. Leia a nota diária de hoje em 01-Diário/YYYY-MM-DD.md
2. Se não existir, crie usando o template de nota diária
3. Liste tarefas pendentes de notas dos últimos 3 dias
4. Sugira 3 prioridades para o dia baseado nos projetos ativos em 02-Projetos/

### /captura [texto]
1. Crie uma nova nota em 00-Inbox com timestamp no nome
2. Inclua o texto como conteúdo
3. Sugira tags relevantes baseado no conteúdo
4. Sugira backlinks para notas existentes no vault que se relacionam

### /fechar
1. Revise a nota diária de hoje
2. Extraia tarefas não completadas
3. Identifique notas na Inbox que precisam ser categorizadas
4. Resuma os principais pontos do dia em 3 frases
