# ExpAPI

API REST com Express + TypeScript + Prisma (MySQL) para o resource **product**.

- **Exercício I – Parte 1:** CRUD de produtos (`index`, `create`, `read`, `update`, `delete`).
- **Exercício I – Parte 2:** validação dos endpoints com **Joi**.

## Estrutura

```
src/
├── index.ts                    # app Express, monta o v1Router em /v1
├── router/v1Router.ts          # importa as rotas de cada resource
├── middlewares/validate.ts     # valida o req.body com um schema Joi (422)
├── resources/product/
│   ├── product.router.ts       # rotas do resource
│   ├── product.controller.ts   # recebe a requisição e responde
│   ├── product.service.ts      # acesso ao banco via Prisma
│   ├── product.schema.ts       # schema Joi
│   └── product.types.ts        # DTOs
└── utils/                      # getEnv e prismaClient
```

## Endpoints

| Ação   | Método | Rota               | Validação Joi |
| ------ | ------ | ------------------ | ------------- |
| index  | GET    | `/v1/products`     | –             |
| create | POST   | `/v1/products`     | sim           |
| read   | GET    | `/v1/products/:id` | –             |
| update | PUT    | `/v1/products/:id` | sim           |
| delete | DELETE | `/v1/products/:id` | –             |

Corpo (JSON) do create/update:

```json
{ "name": "Notebook", "price": 3499.9, "stock": 10 }
```

Regras do schema: `name` com 3 a 100 caracteres, `price` número ≥ 0 com até 2 casas decimais e
`stock` inteiro ≥ 0, todos obrigatórios. Se algum dado for inválido, a API responde
**422 Unprocessable Entity** com a lista de todos os erros encontrados.

## Como rodar

```bash
npm install
cp .env.example .env          # ajuste a senha do MySQL
npm run prisma:migrate        # cria o banco/tabela e gera o Prisma Client
npm start                     # http://localhost:4466
```

## Testes com o Bruno

No Bruno: **Open Collection** → selecione a pasta `bruno/`, escolha o environment **Local**
e execute as requisições na ordem (1 → 6). O *Create* guarda o id do produto criado
na variável `productId`, usada por *Read*, *Update* e *Delete*. A requisição
*6 - Create Invalido* envia dados errados e espera o erro 422 da validação.
