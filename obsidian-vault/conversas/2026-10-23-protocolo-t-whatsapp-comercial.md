---
date: 2026-10-23
tipo: conversa
tags: [conversa, entrega]
---
# Protocolo T: conclusão da LP Brasil no WhatsApp

## Intenção do usuário

Implementar botão para o comercial após formulário completo e recuperar cadastros incompletos.

## Resumo

Código implementado e validado localmente na LP de [[michelle-barbosa-personal-t]], [[ROI Wolves]]. O botão aponta para a instância comercial conferida no CRM. A recuperação tem rotina Apps Script, tag própria e export de automação inativa, sem depender do campo legado Respondi. Uma tag nova foi criada; não houve envio, criação de lead, alteração/ativação de automações, publicação ou push.

## Decisões e limites

Preservar MQL, alterações locais e destino Brasil. Recuperação após 30 minutos de inatividade, mais intervalo de coleta e guarda de dez minutos no CRM. Contatos já existentes e erros ambíguos exigem revisão. Menores conhecidos e linhas históricas ficam fora da nova rotina. Publicação e ativação aguardam autorização específica.

## Ações realizadas

75 testes LP passaram e build estático foi gerado. Formulário completo testado no Chrome contra simulador local com rede externa bloqueada. Corrigido CSS que sobrepunha hidden. Gate RIS passou lint/regras/testes e parou em erro TypeScript preexistente de campanhas (simulated ausente). Servidor/aba temporários encerrados.

## Arquivos e links relacionados

Plano e evidências: [[squads/ROI Wolves/clientes/michelle-barbosa-personal-t/lp/docs/stories/2026-10-23-whatsapp-comercial]]. Arquivos principais: index.html, apps-script.gs, apps-script-recovery.gs, bot/recuperacao-lp.json. O plano contém ordem de publicação, parâmetros sem segredos e três revisões sugeridas, sem execução automática.
