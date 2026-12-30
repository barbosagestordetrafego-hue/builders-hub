# 🚀 Kickoff Hospi — Guia Rápido

**Arquivo gerado:** 08/06/2026  
**Para usar:** Abra no seu navegador durante o kickoff com os stakeholders

---

## 📋 COMO USAR

### ✅ Passo 1: Abra o Painel Interativo
```
docs/kickoff-painel-interativo.html
```
Clique duplo no arquivo OU abra no navegador.

### ✅ Passo 2: Durante o Kickoff

**Estrutura da conversa:**

1. **Diagnóstico Atual (15 min)** — Seção 1
   - Quantos leads? Faturamento? Taxa de conversão?
   - Digite as respostas conforme Lucas/Alberone/Henrique falam

2. **Digital & Marketing (15 min)** — Seção 2
   - Landing page? Instagram? Anúncios?
   - Preencha em tempo real

3. **Operação & Restrições (10 min)** — Seção 3
   - Capacidade? LGPD? Execução?
   - Continue preenchendo

4. **Roadmap & Prioridades (10 min)** — Seção 4
   - O que é prioridade #1?
   - Fecha as perguntas

### ✅ Passo 3: Após o Kickoff

1. **Copie o markdown:**
   - Clique no botão **"📋 Copiar para Clipboard"** (lado direito)
   - Vira verde com "✅ Copiado!"

2. **Cole no arquivo de respostas:**
   - Abra: `docs/11-respostas-kickoff.md`
   - Cole o conteúdo (substituindo os `_[resposta será colada aqui]_`)
   - Salve

3. **Rode `/contexto`:**
   - No Claude Code, digite: `/contexto`
   - Ele vai ler tudo e gerar automaticamente:
     - CLAUDE.md atualizado
     - AGENTS.md atualizado
     - mission-control/ (OKRs, apostas, combinados, personas)

---

## 🎯 DICAS DURANTE O KICKOFF

### 💡 Como fazer as perguntas

**NÃO faça:** "Quantos leads vocês tiveram no mês passado?"

**FAÇA:** "Vamos entender o tráfego de hoje. Quantas pessoas chegam no WhatsApp por semana? E delas, quantas viram agendamento? Vou anotar aqui pra gente ver a taxa de conversão."

### 📝 Anotações paralelas

Se Lucas mencionar algo **extra** que não encaixa nas 25 perguntas, aote em um papel à parte. Depois você adiciona na seção **"NOTAS ADICIONAIS DO KICKOFF"** (fim do arquivo).

### 🔴 Sinais de Alerta

Se ouvir:
- ⚠️ "Não temos esses dados" → Adiciona à seção de oportunidades (coleta de dados é oportunidade #1)
- ⚠️ "Henrique não consegue fazer isso" → Marca como oportunidade para V4 executar
- ⚠️ "A gente não usa email" → Marca como gap crítico (reativação da base fica impossível)

---

## 📊 ESTRUTURA DO PAINEL

### Painel Esquerdo (Perguntas)
- 4 seções colapsáveis (clique no header para expandir/colapsar)
- 25 perguntas distribuídas
- Inputs de texto/textarea — tipo o que você prefere

### Painel Direito (Output)
- Mostra o markdown sendo gerado **em tempo real** conforme você digita
- Barra de progresso no topo (quantas perguntas respondidas)
- Botão "Copiar para Clipboard" ao final

---

## 🎨 DESIGN V4

O painel segue o brandbook da V4:
- **Cor primária:** Vermelho #e50914
- **Tipografia:** Montserrat
- **Paleta:** Vermelho + neutros (branco, cinza, preto)

---

## ❓ E SE ALGO QUEBRAR?

**Se o HTML não abrir:**
- Tente arrastar o arquivo pra um navegador (Chrome, Firefox, Safari)
- Se não funcionar, é culpa de CORS — rode em um servidor local:
  ```bash
  cd "docs/"
  python3 -m http.server 8000
  # Depois acessa http://localhost:8000/kickoff-painel-interativo.html
  ```

**Se perder as respostas:**
- Não se preocupe! As respostas são salvas no HTML (localStorage)
- Mas sempre copie pro Markdown quando terminar

---

## 📚 ARQUIVOS RELACIONADOS

| Arquivo | Função |
|---------|--------|
| `10-diagnostico-instagram-lp-kickoff.md` | Análise de LP + Instagram + perguntas estratégicas |
| `kickoff-painel-interativo.html` | **Painel interativo (abra aqui!)** |
| `11-respostas-kickoff.md` | Template pra colar as respostas copiadas |
| `CLAUDE.md` | Contexto consolidado (atualizado após `/contexto`) |
| `mission-control/` | OKRs, apostas, combinados (atualizado após `/contexto`) |

---

## 🚀 TIMELINE

**Hoje (08/06):**
- Você lê este arquivo ✓
- Você abre o painel interativo
- Você faz o kickoff com Lucas/Alberone/Henrique

**Após o kickoff:**
- Você copia o markdown do painel
- Você cola em `11-respostas-kickoff.md`
- Você roda `/contexto`
- Mission Control fica pronto!

---

## 💬 EXEMPLO: Como Preencher

**Pergunta:** "Quantos leads/mês via WhatsApp?"

**Você pergunta pra Lucas:** "Henrique, quantas mensagens chegam no WhatsApp por mês? E quantas viram agendamento?"

**Henrique responde:** "Uns 60-80 por mês, mas uns 50% são spam ou pacientes antigos perguntando qualquer coisa. De leads novos mesmo, umas 30-40 de verdade. Desses, talvez uns 30% viram agendamento."

**Você digita no painel:**
```
~60 leads/mês total (50% spam/base antiga)
~30-40 leads novos/mês
Taxa de conversão: ~30% (lead → agendamento)
```

**E pronto!** Já está consolidado e aparecendo em tempo real no lado direito.

---

## ✅ CHECKLIST PRÉ-KICKOFF

- [ ] Leu este arquivo
- [ ] Abriu o painel interativo HTML (testou se abre no navegador)
- [ ] Tem papel + caneta pra anotações extras
- [ ] Confirmou os contatos: Lucas, Alberone, Henrique
- [ ] Horário da call confirmado
- [ ] Tem link/arquivo do Drive com a reunião anterior (pra citar contexto)

---

**Boa sorte! Você vai conseguir! 🚀**

Se tiver dúvida durante a call, para e manda mensagem que eu ajudo.
