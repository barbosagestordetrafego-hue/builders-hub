# Backup DNS - Deon

Data do registro: 2026-08-26

Contexto: backup da configuracao DNS antes de remover temporariamente o registro AAAA para testar instabilidade de acesso ao site `deonmateriaisparaconstrucao.com`.

## Registros atuais salvos

| Tipo | Nome | Prioridade | Conteudo | TTL |
| --- | --- | --- | --- | --- |
| CNAME | www | 0 | deonmateriaisparaconstrucao.com | 14400 |
| CNAME | autodiscover | 0 | autodiscover.mail.hostinger.com | 300 |
| A | ftp | 0 | 147.79.84.62 | 1800 |
| CNAME | autoconfig | 0 | autoconfig.mail.hostinger.com | 300 |
| AAAA | @ | 0 | 2a02:4780:13:1764:0:1c4c:9829:3 | 1800 |
| TXT | @ | 0 | "v=spf1 include:_spf.mail.hostinger.com ~all" | 14400 |
| MX | @ | 10 | mx2.hostinger.com.br | 14400 |
| MX | @ | 5 | mx1.hostinger.com.br | 14400 |
| A | @ | 0 | 147.79.84.62 | 1800 |

## Reversao

Se precisar voltar ao estado anterior, recriar o registro:

| Tipo | Nome | Prioridade | Conteudo | TTL |
| --- | --- | --- | --- | --- |
| AAAA | @ | 0 | 2a02:4780:13:1764:0:1c4c:9829:3 | 1800 |

Depois de reverter, limpar cache da Hostinger/LiteSpeed e reemitir/validar SSL se o painel solicitar.
