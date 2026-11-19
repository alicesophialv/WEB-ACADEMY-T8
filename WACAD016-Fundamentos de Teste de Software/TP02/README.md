# TP02 – Testes com Jest e React Testing Library

Testes unitários para o componente **FavoritesList**, feitos sobre o projeto base [biankavm/wa-loja-tests](https://github.com/biankavm/wa-loja-tests).

## Como executar

```bash
npm install
npm test
```

## Componente testado

O teste está em [`src/app/components/FavoritesList/FavoritesList.spec.tsx`](src/app/components/FavoritesList/FavoritesList.spec.tsx).

Os testes usam um contexto de favoritos real, com `useState`, já iniciado com os produtos de cada cenário. Assim dá para testar o clique em **Remover** atualizando a tela de verdade, sem mocks. Os cenários estão divididos em quatro `describe`:

| Grupo | O que é verificado |
|---|---|
| Lista vazia | Título, mensagem "Sua lista de favoritos está vazia.", ausência da tabela e dos botões, rodapé com quantidade 0 e total R$ 0, e estado inicial com o `FavoritesProvider` padrão. |
| Com produtos favoritados | Cabeçalhos da tabela, uma linha por produto e, em cada linha, nome, descrição, imagem, preço com desconto (2 casas decimais), percentual de desconto e botão Remover. Também a quantidade e o valor total no rodapé. |
| Remoção de produto | Remove só o produto clicado, atualiza a quantidade e o total, e volta para a mensagem de lista vazia quando o último produto é removido. |
| Layout e estilos | Classes do Bootstrap do card, do título, da tabela (`table-responsive`, `table-borderless`), do botão (`btn-outline-danger btn-sm`) e do rodapé (`card-footer`, `text-muted`). |

## Resultado

- 25 testes passando: 22 do `FavoritesList` e 3 do exemplo do `ProductCard`.
- Cobertura de 100% em `FavoritesList.tsx` e em `FavoriteItem.tsx`, que é renderizado dentro da lista.
- A saída completa do Jest está em [`evidencias/resultado-testes.txt`](evidencias/resultado-testes.txt).

> O aviso `React does not recognize the fetchPriority prop` que aparece no console vem do `next/image` (Next 14 com React 18) e não afeta os testes.
