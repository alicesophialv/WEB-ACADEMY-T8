# ExpAPI — Exercício I (Parte 1)

API REST com Express + TypeScript + Prisma (MySQL) para o resource **product**.

## Endpoints

| Ação   | Método | Rota            |
| ------ | ------ | --------------- |
| index  | GET    | `/products`     |
| create | POST   | `/products`     |
| read   | GET    | `/products/:id` |
| update | PUT    | `/products/:id` |
| delete | DELETE | `/products/:id` |

Corpo (JSON) do create/update:

```json
{ "name": "Notebook", "price": 3499.9, "stock": 10 }
```

No update todos os campos são opcionais.

## Como rodar

```bash
npm install
cp .env.example .env          # ajuste a senha do MySQL
npm run prisma:migrate        # cria o banco/tabela e gera o Prisma Client
npm start                     # http://localhost:4466
```

## Testes com o Bruno

No Bruno: **Open Collection** → selecione a pasta `bruno/`, escolha o environment **Local**
e execute as requisições na ordem (1 → 5). O *Create* guarda o id do produto criado
na variável `productId`, usada por *Read*, *Update* e *Delete*.
