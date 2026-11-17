# WA Loja - React + Next

TP1 da disciplina de React (WACAD014).

Loja virtual feita com Next.js (App Router), React, TypeScript e Bootstrap.

## Como rodar

```bash
npm install
npm run dev
```

Depois é só abrir http://localhost:3000

## Rotas

- `/` - listagem de produtos (com resumo do carrinho)
- `/cart` - carrinho

## O que foi feito

- Aula 01: projeto criado com create-next-app, rotas `/` e `/cart`, Navbar no layout raiz, Bootstrap e quebra em componentes (ProductList, ProductCard, CartSummary, CartList, CartItem)
- Aula 02: dados vindo dos mocks via props (pasta `mocks`), tipagens na pasta `types`, imagens remotas liberadas no `next.config.ts`, `useState` na home (adicionar ao carrinho) e no carrinho (remover item)
