# TP01 – Testes unitários com Jest

Testes unitários para as funções de [`src/utils/validacoes.js`](src/utils/validacoes.js), feitos sobre o projeto base [biankavm/tests-app](https://github.com/biankavm/tests-app).

## Como executar

```bash
npm install
npm test            # executa os testes
npm run coverage    # executa os testes com relatório de cobertura
```

## Testes

Arquivo: [`src/utils/validacoes.test.js`](src/utils/validacoes.test.js), com um `describe` para cada função e `describe`s internos para cada cenário.

## Bugs encontrados e corrigidos

| Função | Bug | Correção |
|---|---|---|
| `firstName` | Usava `lastIndexOf(" ")`, então devolvia tudo menos o último nome (`"Maria da Silva"` → `"Maria da"`). Também não tratava espaços no começo, no fim ou repetidos. | Aplica `trim()` e corta no **primeiro** caractere de espaço em branco. |
| `checkStockAvailability` | Ignorava a `quantity`: só checava se o estoque era `0`. Produto inexistente (`undefined`) era tratado como disponível. | Retorna `false` para produto não cadastrado e para quantidade inválida (não inteira ou ≤ 0). Caso contrário, compara `quantity <= estoque`. |
| `calculateTotalPrice` | Sobrescrevia o total (`total = price`), então só o último preço contava, e a quantidade era ignorada. | Acumula `total += price * quantity`. |

## Evidências

- [`evidencias/antes-da-correcao.txt`](evidencias/antes-da-correcao.txt): saída do Jest com o código original (22 falhas, 19 aprovados, 41 no total).
- [`evidencias/depois-da-correcao.txt`](evidencias/depois-da-correcao.txt): saída do Jest após as correções (41/41 aprovados, 100% de cobertura).
