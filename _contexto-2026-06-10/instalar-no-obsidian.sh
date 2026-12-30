#!/bin/bash
# Script para instalar as notas de contexto no vault do Obsidian
# Execute: bash ~/Documents/builders-hub-main/_contexto-2026-06-10/instalar-no-obsidian.sh

VAULT="$HOME/Documents/Cerebro-TESTE/Cerebro VITOR"
ORIGEM="$HOME/Documents/builders-hub-main/_contexto-2026-06-10"
DATA="2026-06-10"

echo "📦 Instalando notas de contexto no Obsidian..."
echo "   Vault: $VAULT"

# Criar pastas se não existirem
mkdir -p "$VAULT/01 - Projetos/Galli"
mkdir -p "$VAULT/01 - Projetos/Multidados"
mkdir -p "$VAULT/01 - Projetos/Odonto Ataya"
mkdir -p "$VAULT/01 - Projetos/Centro Sul"
mkdir -p "$VAULT/01 - Projetos/Pincel Atomico"
mkdir -p "$VAULT/01 - Projetos/Baroni Import"
mkdir -p "$VAULT/01 - Projetos/Conect Envios"
mkdir -p "$VAULT/03 - Marketing & Estratégia"
mkdir -p "$VAULT/01 - Diário"

# Copiar notas de clientes
cp "$ORIGEM/01 - Projetos/Galli/contexto-meta-ads.md" "$VAULT/01 - Projetos/Galli/"
cp "$ORIGEM/01 - Projetos/Multidados/contexto-lp-e-pmax.md" "$VAULT/01 - Projetos/Multidados/"
cp "$ORIGEM/01 - Projetos/Odonto Ataya/contexto-plano-150k.md" "$VAULT/01 - Projetos/Odonto Ataya/"
cp "$ORIGEM/01 - Projetos/Centro Sul/contexto-automacao-utm.md" "$VAULT/01 - Projetos/Centro Sul/"
cp "$ORIGEM/01 - Projetos/Pincel Atomico/contexto-formulario-qualificacao.md" "$VAULT/01 - Projetos/Pincel Atomico/"
cp "$ORIGEM/01 - Projetos/Baroni Import/contexto-google-ads-ram-rampage.md" "$VAULT/01 - Projetos/Baroni Import/"
cp "$ORIGEM/01 - Projetos/Conect Envios/contexto-estrategia-copa.md" "$VAULT/01 - Projetos/Conect Envios/"
cp "$ORIGEM/03 - Marketing & Estrategia/contexto-skills-atualizacoes.md" "$VAULT/03 - Marketing & Estratégia/"

# Copiar índice do dia para o Diário
cp "$ORIGEM/INDICE-2026-06-10.md" "$VAULT/01 - Diário/$DATA.md"

echo ""
echo "✅ Notas instaladas! Abre o Obsidian e pressione Cmd+R para recarregar."
echo ""
echo "📄 Arquivos criados:"
echo "   01 - Projetos/Galli/contexto-meta-ads.md"
echo "   01 - Projetos/Multidados/contexto-lp-e-pmax.md"
echo "   01 - Projetos/Odonto Ataya/contexto-plano-150k.md"
echo "   01 - Projetos/Centro Sul/contexto-automacao-utm.md"
echo "   01 - Projetos/Pincel Atomico/contexto-formulario-qualificacao.md"
echo "   01 - Projetos/Baroni Import/contexto-google-ads-ram-rampage.md"
echo "   01 - Projetos/Conect Envios/contexto-estrategia-copa.md"
echo "   03 - Marketing & Estratégia/contexto-skills-atualizacoes.md"
echo "   01 - Diário/$DATA.md  ← índice do dia com todas as tarefas"
