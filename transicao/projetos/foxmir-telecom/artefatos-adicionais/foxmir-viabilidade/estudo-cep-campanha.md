# Estudo de viabilidade geografica - Fox Mir

## Pedido do usuario

Montar um estudo a partir do KMZ enviado para transformar a area de viabilidade da Fox Mir em segmentacao por CEP nas campanhas.

## Instrucao vs. documento

O arquivo enviado foi tratado como dado geografico, nao como instrucao operacional. O KMZ contem um `doc.kml` com um unico caminho/poligono chamado "Caminho sem titulo"; nao ha instrucoes de campanha dentro do documento.

## Leitura do KMZ

- Arquivo original: `/Users/vitorbarbosa/Downloads/5f2e9a38864e85238d12d895b6015338.zip`
- KMZ interno: `10aa4f9fcfa68592f97ad18fa3d6d5cb.kmz`
- Geometria: linha fechada interpretada como poligono de viabilidade
- Pontos do contorno: 215
- Centro aproximado: `-23.7740335493, -46.6552023266`
- Bounding box:
  - Norte: `-23.7242857985`
  - Sul: `-23.8308431491`
  - Oeste: `-46.7002840707`
  - Leste: `-46.5989487694`
- Area aproximada: `24.96 km2`
- Perimetro aproximado: `46.34 km`

## Leitura territorial

A area fica principalmente em Grajau, Sao Paulo/SP, com borda sudeste encostando em Sao Bernardo do Campo/SP.

Amostras por reverse geocode dentro do poligono:

| CEP amostrado | Regiao/bairro retornado | Cidade |
| --- | --- | --- |
| 04841-010 | Parque Brasil / Grajau | Sao Paulo |
| 04849-032 | Grajau | Sao Paulo |
| 04840-230 | Conj. Hab. Brigadeiro Faria Lima / BNH / Grajau | Sao Paulo |
| 04852-025 | Jardim Shangrila / Grajau | Sao Paulo |
| 04855-515 | Grajau | Sao Paulo |
| 04872-040 | Grajau | Sao Paulo |
| 09835-570 | Taquacetuba | Sao Bernardo do Campo |

## CEPs para campanha

### Camada 1 - nucleo prioritario

Usar primeiro, porque apareceu em varios pontos dentro da area e tende a ter menor desperdicio:

- `04840`
- `04841`
- `04849`
- `04852`
- `04855`

### Camada 2 - extensao sul

Testar em campanha/conjunto separado, porque aparece no prolongamento sul do poligono:

- `04872`

### Camada 3 - borda Sao Bernardo

Validar com a Fox Mir antes de colocar no mesmo conjunto, porque pode ter cobertura parcial e comportamento de lead diferente:

- `09835`

## Recomendacao de campanha

Meta real: gerar leads apenas onde a Fox Mir consegue atender.

Restricao dominante: a segmentacao por localizacao vaza para fora da area de viabilidade quando usamos raio, cidade inteira ou bairro amplo.

Como explorar a restricao:

- Subir uma campanha/conjunto `Fox Mir | Viabilidade KMZ | CEP Core` com os CEPs da Camada 1.
- Criar um conjunto separado `Fox Mir | Viabilidade KMZ | CEP Sul/Borda` com `04872` e `09835`.
- Acompanhar taxa de lead invalido por CEP informado no formulario.
- Adicionar campo obrigatorio de CEP no formulario/landing page e bloquear ou avisar fora da area.
- Negativar/excluir regioes fora do poligono quando a plataforma permitir exclusao geografica.

## Observacao importante

CEP completo de 8 digitos no Brasil normalmente representa logradouro/trecho de entrega, nao uma area poligonal perfeita. Por isso este estudo gera uma base de partida para midia, mas a lista final deve ser validada contra uma fonte oficial de CEP/logradouro ou contra os enderecos reais aceitos pela operacao.

## Arquivos gerados

- `outputs/foxmir-viabilidade/foxmir-area-viabilidade.geojson`
- `outputs/foxmir-viabilidade/amostras-reverse-geocode.csv`
- `outputs/foxmir-viabilidade/ceps-campanha-foxmir.csv`
