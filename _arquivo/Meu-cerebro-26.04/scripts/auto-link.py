#!/usr/bin/env python3
"""
auto-link.py — Conecta automaticamente notas novas no vault do Obsidian
Uso: python3 scripts/auto-link.py

Roda sempre que:
- Você adicionar um novo cliente (/novo-cliente)
- Jogar arquivos novos nas pastas de checkin/calls/docs
- Sentir que o grafo ficou bagunçado

O script NUNCA apaga links existentes — só adiciona.
"""

import os
import sys

# ─── CONFIG ─────────────────────────────────────────────────────────────────
VAULT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CLIENTES_BASE_3 = os.path.join(VAULT, "03-Áreas", "ROI-Wolves", "clientes")
CLIENTES_BASE_2 = os.path.join(VAULT, "02-Projetos", "Squad - ROI Wolves")

# Detecta clientes automaticamente (qualquer pasta dentro de clientes/)
def get_clientes():
    clientes = {}
    if not os.path.exists(CLIENTES_BASE_3):
        return clientes
    for d in os.listdir(CLIENTES_BASE_3):
        path = os.path.join(CLIENTES_BASE_3, d)
        if os.path.isdir(path) and not d.startswith('.'):
            # Tenta ler o nome amigável do hub .md se existir
            hub = os.path.join(path, f"{d}.md")
            nome = d.replace('-', ' ').title()
            if os.path.exists(hub):
                with open(hub, 'r', encoding='utf-8') as f:
                    for line in f:
                        if line.startswith('# '):
                            nome = line.strip('# \n').split('|')[-1].strip()
                            # Remove emoji prefix
                            if nome and not nome[0].isalpha():
                                nome = nome[2:].strip()
                            break
            clientes[d] = nome
    return clientes

# ─── HELPERS ────────────────────────────────────────────────────────────────
def has_link(content):
    return '[[' in content

def prepend_link(fpath, link_text):
    """Adiciona backlink no topo do arquivo se não tiver"""
    try:
        with open(fpath, 'r', encoding='utf-8') as f:
            content = f.read()
    except Exception:
        return False

    if has_link(content):
        return False  # já tem link, não toca

    link = f"\n> {link_text}\n\n"

    # Insere após frontmatter YAML se existir
    if content.startswith('---'):
        end = content.find('---', 3)
        if end != -1:
            new_content = content[:end+3] + link + content[end+3:].lstrip('\n')
        else:
            new_content = link + content
    else:
        new_content = link + content

    try:
        with open(fpath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        return True
    except Exception:
        return False

# ─── CRIAR/ATUALIZAR HUB DO CLIENTE ─────────────────────────────────────────
def ensure_client_hub(slug, nome, folder):
    """Cria ou atualiza o arquivo hub {slug}.md de um cliente"""
    hub_path = os.path.join(folder, f"{slug}.md")

    # Subfunção para listar arquivos .md de uma subpasta
    def list_md(subdir, exclude_bruto=True):
        p = os.path.join(folder, subdir)
        if not os.path.exists(p):
            return []
        results = []
        for f in sorted(os.listdir(p)):
            if f.endswith('.md') and not f.startswith('.'):
                results.append(f.replace('.md', ''))
        return results

    def list_md_deep(subdir):
        p = os.path.join(folder, subdir)
        if not os.path.exists(p):
            return []
        results = []
        for f in sorted(os.listdir(p)):
            if f.endswith('.md') and not f.startswith('prompt-'):
                results.append(f.replace('.md', ''))
        return results

    mc_files = {
        "okr-quarter": "📊 OKR do Quarter",
        "apostas-vivas": "🎲 Apostas Vivas",
        "combinados": "🤝 Combinados",
        "personas-call": "👥 Personas da Call",
        "historico-checkins": "📅 Histórico de Check-ins",
        "estrategia-comercial-v4": "💼 Estratégia Comercial V4",
        "historico-preparacoes": "🗒️ Histórico de Preparações",
    }

    lines = [
        "---",
        f"tags: [cliente, roi-wolves, hub]",
        f"aliases: [{slug}]",
        "---",
        "",
        f"# {nome}",
        "",
        f"> **Squad:** [[ROI-Wolves/INDEX|ROI Wolves]] · **Home:** [[HOME]]",
        "",
        "---",
        "",
    ]

    mc_path = os.path.join(folder, "mission-control")
    if os.path.exists(mc_path):
        lines += ["## 🎯 Mission Control", ""]
        for key, label in mc_files.items():
            if os.path.exists(os.path.join(mc_path, f"{key}.md")):
                lines.append(f"- [[{key}|{label}]]")
        lines.append("")

    for subdir, header, icon in [
        ("calls", "Calls & Reuniões", "📞"),
        ("checkins", "Check-ins", "✅"),
        ("campanhas", "Campanhas", "📢"),
    ]:
        items = list_md(subdir)
        if items:
            lines += [f"## {icon} {header}", ""]
            for name in items:
                lines.append(f"- [[{name}]]")
            lines.append("")

    docs_path = os.path.join(folder, "docs")
    if os.path.exists(docs_path):
        top_docs = [f.replace('.md', '') for f in sorted(os.listdir(docs_path)) if f.endswith('.md')]
        handoff = list_md_deep("docs/handoff")
        pesquisa = list_md_deep("docs/pesquisa-profunda")

        if top_docs or handoff or pesquisa:
            lines += ["## 📄 Documentos", ""]
            for name in top_docs:
                lines.append(f"- [[{name}]]")
            if handoff:
                lines += ["", "**Handoff:**"]
                for name in handoff:
                    lines.append(f"- [[{name}]]")
            if pesquisa:
                lines += ["", "**Pesquisa Profunda:**"]
                for name in pesquisa:
                    lines.append(f"- [[{name}]]")
            lines.append("")

    if os.path.exists(os.path.join(folder, "links.md")):
        lines += ["## 🔗 Links Úteis", "", "→ [[links|Links externos do cliente]]", ""]

    lines += ["---", "", f"← [[HOME]] · [[ROI-Wolves/INDEX|Índice ROI Wolves]]", ""]

    with open(hub_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))
    return True

# ─── PROCESSAR CLIENTE ───────────────────────────────────────────────────────
def process_client(slug, nome, folder):
    count = 0
    backlink = f"← [[{slug}|{nome}]] · [[HOME]] · [[ROI-Wolves/INDEX|ROI Wolves]]"

    subdirs = ["mission-control", "calls", "checkins", "campanhas", "docs"]

    for subdir in subdirs:
        subdir_path = os.path.join(folder, subdir)
        if not os.path.exists(subdir_path):
            continue
        for root, dirs, files in os.walk(subdir_path):
            dirs[:] = [d for d in dirs]  # walk everything
            for fname in files:
                if not fname.endswith('.md'):
                    continue
                fpath = os.path.join(root, fname)
                extra = ""
                if "pesquisa-profunda" in root:
                    extra = " · **Pesquisa Profunda**"
                elif "handoff" in root:
                    extra = " · **Handoff**"
                if prepend_link(fpath, backlink + extra):
                    count += 1

    # Root files
    for fname in ['README.md', 'CLAUDE.md', 'AGENTS.md', 'links.md']:
        fpath = os.path.join(folder, fname)
        if os.path.exists(fpath) and prepend_link(fpath, backlink):
            count += 1

    return count

# ─── MAIN ────────────────────────────────────────────────────────────────────
def main():
    print("🔗 auto-link.py — Conectando notas soltas do vault...\n")

    clientes = get_clientes()
    if not clientes:
        print("❌ Nenhum cliente encontrado em 03-Áreas/ROI-Wolves/clientes/")
        sys.exit(1)

    print(f"📋 Clientes detectados: {', '.join(clientes.keys())}\n")

    total = 0

    for slug, nome in clientes.items():
        folder3 = os.path.join(CLIENTES_BASE_3, slug)
        folder2 = os.path.join(CLIENTES_BASE_2, slug)

        # Garante que hub existe e está atualizado
        if os.path.exists(folder3):
            ensure_client_hub(slug, nome, folder3)
            c = process_client(slug, nome, folder3)
            total += c
            if c > 0:
                print(f"  ✅ {nome}: +{c} arquivos conectados (03-Áreas)")

        # Espelha para 02-Projetos
        if os.path.exists(folder2):
            hub2 = os.path.join(folder2, f"{slug}.md")
            if not os.path.exists(hub2):
                with open(hub2, 'w', encoding='utf-8') as f:
                    f.write(f"---\ntags: [cliente, roi-wolves, hub]\n---\n\n# {nome}\n\n→ Ver hub completo: [[{slug}|Hub {nome}]]\n\n← [[HOME]] · [[ROI-Wolves/INDEX|ROI Wolves]]\n")
            c = process_client(slug, nome, folder2)
            total += c
            if c > 0:
                print(f"  ✅ {nome}: +{c} arquivos conectados (02-Projetos)")

    # Verifica arquivos sem links no vault inteiro
    orphans = []
    for root, dirs, files in os.walk(VAULT):
        dirs[:] = [d for d in dirs if not d.startswith('.') and d != 'scripts']
        for fname in files:
            if not fname.endswith('.md'):
                continue
            fpath = os.path.join(root, fname)
            with open(fpath, 'r', encoding='utf-8') as f:
                content = f.read()
            if '[[' not in content:
                orphans.append(fpath.replace(VAULT+'/', ''))

    print(f"\n📊 Resultado:")
    print(f"   Arquivos conectados nesta rodada: {total}")
    if orphans:
        print(f"   Notas ainda sem links ({len(orphans)}):")
        for o in orphans[:10]:
            print(f"     - {o}")
        if len(orphans) > 10:
            print(f"     ... e mais {len(orphans)-10}")
    else:
        print(f"   Vault 100% conectado! ✨")

    print("\n✅ Done!")

if __name__ == "__main__":
    main()
