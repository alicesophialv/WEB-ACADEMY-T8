# WA Loja - React + Next

TP2 da disciplina de React (WACAD014). Feito em cima do projeto do TP1.

Loja virtual feita com Next.js (App Router), React, TypeScript e Bootstrap.

## Como rodar

```bash
npm install
npm run dev
```

Depois é só abrir http://localhost:3000

A API de favoritos é um json-server publicado na Vercel. O endereço fica em `src/app/services/api.ts` (`favoriteApi`).

## Rotas

- `/` - listagem de produtos (com resumo do carrinho)
- `/cart` - carrinho
- `/favorites` - produtos favoritos
- `/product/[product]` - detalhes de um produto (ex: `/product/notebook`)
- `/login` - login
- `/register` - cadastro

## O que foi feito

### TP1

- Aula 01: projeto criado com create-next-app, rotas `/` e `/cart`, Navbar no layout raiz, Bootstrap e quebra em componentes (ProductList, ProductCard, CartSummary, CartList, CartItem)
- Aula 02: dados vindo dos mocks via props (pasta `mocks`), tipagens na pasta `types`, imagens remotas liberadas no `next.config.ts`, `useState` na home (adicionar ao carrinho) e no carrinho (remover item)

### TP2

- Aula 03:
  - `BootstrapClient` com `useEffect` para carregar o JS do Bootstrap (navbar colapsa em telas menores)
  - axios (`services/api.ts`) + React Query (`ReactQueryClientProvider` com Devtools)
  - listagem de produtos vindo da API do ranek com `useQuery`
  - botão "Favoritar" no ProductCard com `useMutation` (POST na API de favoritos) e feedback com react-toastify
- Aula 04:
  - página `/favorites` com `useQuery` (GET), estados de carregando e erro, e botão remover com `useMutation` (DELETE) + `invalidateQueries`
  - páginas de login e cadastro, Navbar escondida nelas com `usePathname`, botão Sair levando para `/login`
  - página de detalhes do produto com rota dinâmica, `useParams` e `useQuery`; clicar na imagem do card leva para ela com `router.push`
  - formulários de login e cadastro controlados com `useState` (`value` + `onChange`), `handleSubmit` com `preventDefault`, `console.log` dos dados e redirecionamento para `/` (essa versão está no commit "Trabalho Prático 2 (TP2)")
- Opcional: formulários de login e cadastro refatorados com React Hook Form (`useForm`, `register`, `handleSubmit` e `formState.errors`), com campos obrigatórios, senha com no mínimo 6 caracteres e confirmação de email
