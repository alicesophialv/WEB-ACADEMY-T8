# ExpAPI

API REST com Express + TypeScript + Prisma (MySQL) para o resource **product**.

- **Exercício I – Parte 1:** CRUD de produtos (`index`, `create`, `read`, `update`, `delete`).
- **Exercício I – Parte 2:** validação dos endpoints com **Joi**.
- **WACAD013 – Exercício 1:** troca de linguagem utilizando **cookies** (`cookie-parser`).
- **WACAD013 – Exercício 2:** CRUD de usuários (modelos `User`/`UserType`, seed e senhas com **bcryptjs**).
- **WACAD013 – Exercício 3:** sessões (`express-session`), resource **auth** e middlewares **isAdmin** e **isAuth**.
- **WACAD013 – Exercício 4:** resource **purchase** com carrinho de compras na sessão e conclusão da compra.
- **WACAD013 – Exercício 5:** documentação da API com **Swagger** (`swagger-jsdoc` + `swagger-ui-express`).

## Estrutura

```
src/
├── index.ts                    # app Express, monta o v1Router em /v1 e o Swagger em /api
├── swagger.ts                  # configuração do swagger-jsdoc (info, servers, schemas)
├── router/v1Router.ts          # importa as rotas de cada resource
├── middlewares/validate.ts     # valida o req.body com um schema Joi (422)
├── middlewares/setLangCookie.ts # cria o cookie lang=pt-BR no 1º acesso
├── middlewares/isAuth.ts       # bloqueia quem não está logado (401)
├── middlewares/isAdmin.ts      # bloqueia quem não é admin (403)
├── resources/auth/             # signup, login, logout e me
├── resources/purchase/         # carrinho (sessão) e compras (banco)
├── types/express-session.d.ts  # adiciona userId e userTypeId à sessão
├── resources/language/         # resource para consultar/trocar a linguagem
├── resources/user/             # CRUD de usuários (router, controller, service, schema, types)
├── resources/userType/         # userType.constants.ts com os ids de ADMIN e CLIENT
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

## Troca de linguagem (cookies)

O middleware `cookie-parser` lê os cookies enviados pelo cliente (`req.cookies`) e o
middleware `setLangCookie` cria o cookie `lang` com o valor padrão `pt-BR` quando o
cliente ainda não o possui.

| Ação   | Método | Rota                   | Corpo                  |
| ------ | ------ | ---------------------- | ---------------------- |
| index  | GET    | `/v1/languages`        | –                      |
| change | POST   | `/v1/languages/change` | `{ "lang": "en-US" }`  |

O `change` valida (Joi) que `lang` seja `pt-BR` ou `en-US` (senão responde 422) e usa
`res.cookie("lang", lang)` para que o cliente atualize o cookie. No Bruno, abra o painel
**Cookies** para ver o valor de `lang` mudar de `pt-BR` para `en-US`.

## Usuários

Modelos `User` e `UserType` em `prisma/schema.prisma`. O seed (`prisma/seed.ts`) cadastra os
tipos **admin** e **client** com os ids fixos de `userType.constants.ts`.

| Ação   | Método | Rota            | Validação Joi |
| ------ | ------ | --------------- | ------------- |
| index  | GET    | `/v1/users`     | –             |
| create | POST   | `/v1/users`     | sim           |
| read   | GET    | `/v1/users/:id` | –             |
| update | PUT    | `/v1/users/:id` | sim           |
| delete | DELETE | `/v1/users/:id` | –             |

```json
{ "name": "Maria", "email": "maria@mail.com", "password": "123456",
  "userTypeId": "6a4cda94-fbb6-476b-be29-f4124cae9058" }
```

- A senha é criptografada com `bcrypt.genSalt(10)` + `bcrypt.hash` antes de ir para o banco.
- As respostas usam o `UserDto` (tipo `User` **sem** a propriedade `password`).
- E-mail repetido → **409 Conflict**; dados inválidos → **422**. No update a senha é opcional.

## Autenticação e autorização

O `express-session` guarda no servidor as variáveis de sessão `userId` e `userTypeId`
(criadas no login); o cliente guarda apenas o cookie `connect.sid`.

| Ação   | Método | Rota               | Proteção |
| ------ | ------ | ------------------ | -------- |
| signup | POST   | `/v1/auth/signup`  | –  (sempre cria um CLIENT) |
| login  | POST   | `/v1/auth/login`   | –        |
| logout | POST   | `/v1/auth/logout`  | isAuth   |
| me     | GET    | `/v1/auth/me`      | isAuth   |

- **isAuth**: deixa passar qualquer usuário logado; senão responde **401 Unauthorized**.
- **isAdmin**: deixa passar só quem tem `userTypeId` de ADMIN; senão responde **403 Forbidden**.
- Produtos: listar/ver são públicos; criar, alterar e apagar exigem **isAdmin**.
- Usuários: todo o CRUD `/v1/users` exige **isAdmin** (clientes usam o `/auth/signup`).

O seed cria um administrador de desenvolvimento: **admin@expapi.com / admin123**.

## Compras

O carrinho é a variável de sessão `cart`: um array de `{ productId, quantity }`. Só vai para o
banco quando a compra é concluída, criando uma `Purchase` com seus `PurchaseItem`s.
Todas as rotas exigem login (**isAuth**).

| Ação                  | Método | Rota                             | Corpo                            |
| --------------------- | ------ | -------------------------------- | -------------------------------- |
| ver carrinho          | GET    | `/v1/purchases/cart`             | –                                |
| adicionar ao carrinho | POST   | `/v1/purchases/cart`             | `{ "productId": "...", "quantity": 2 }` |
| alterar quantidade    | PUT    | `/v1/purchases/cart/:productId`  | `{ "quantity": 3 }`              |
| remover do carrinho   | DELETE | `/v1/purchases/cart/:productId`  | –                                |
| esvaziar carrinho     | DELETE | `/v1/purchases/cart`             | –                                |
| concluir compra       | POST   | `/v1/purchases`                  | –                                |
| minhas compras        | GET    | `/v1/purchases`                  | –                                |
| ver uma compra        | GET    | `/v1/purchases/:id`              | – (dono ou admin)                |

- Adicionar um produto que já está no carrinho soma as quantidades.
- Produto inexistente → **404**; quantidade maior que o estoque → **409**; carrinho vazio → **400**.
- A conclusão roda numa **transação**: baixa o estoque, salva os itens com o preço do momento
  (`PurchaseItem.price`) e esvazia o carrinho. Se algum item falhar, nada é salvo.

## Documentação (Swagger)

Com o servidor rodando, acesse **http://localhost:4466/api**.

O `src/swagger.ts` define as informações da API e os schemas (`Product`, `CreateProduct`,
`User`, `Cart`, `Purchase`, ...). Cada rota é documentada com um comentário `@openapi`
logo acima dela, nos arquivos `src/resources/**/*.router.ts`, que o `swagger-jsdoc` lê
para gerar a página.

Para testar rotas protegidas pela própria página, execute primeiro **Auth → POST /auth/login**
(ex.: `admin@expapi.com` / `admin123`): o navegador guarda o cookie `connect.sid` e o envia
nas requisições seguintes.

## Como rodar

```bash
npm install
cp .env.example .env          # ajuste a senha do MySQL
npm run prisma:migrate        # cria o banco e as tabelas
npx prisma generate           # gera o Prisma Client
npx prisma db seed            # cadastra os tipos de usuário e o admin inicial
npm start                     # http://localhost:4466  (docs em /api)
```

## Testes com o Bruno

No Bruno: **Open Collection** → selecione a pasta `bruno/`, escolha o environment **Local**
e execute as requisições na ordem (1 → 6). O *Create* guarda o id do produto criado
na variável `productId`, usada por *Read*, *Update* e *Delete*. A requisição
*6 - Create Invalido* envia dados errados e espera o erro 422 da validação.
Na pasta `language/` ficam as requisições de consulta e troca de linguagem, e na pasta
`users/` as do CRUD de usuários (o *Create Client* guarda o id em `userId`).
A pasta `auth/` testa o signup, login, logout e os middlewares. Como produtos (criar,
alterar, apagar) e usuários exigem admin, rode antes o **auth/7 - Login Admin** — o Bruno
guarda o cookie `connect.sid` e o envia nas próximas requisições.
A pasta `purchases/` monta o carrinho com o produto de `productId` e conclui a compra
(faça login antes, com o cliente ou o admin).
