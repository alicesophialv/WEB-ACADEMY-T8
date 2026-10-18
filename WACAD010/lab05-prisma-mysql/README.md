# Laboratório 04 — Prisma ORM + TypeScript + MySQL

Projeto inicial baseado no **esquema relacional do sistema de compras** do Laboratório 04.

## O que está incluído

- TypeScript com `tsx` para executar o projeto localmente.
- Prisma ORM 7 e Prisma Client com driver adapter para MySQL/MariaDB.
- `prisma/schema.prisma` com as oito tabelas do desenho: `cliente`, `endereco`, `compras`, `item_compra`, `itens_estoque`, `produto`, `subcategoria_produto` e `categoria_produto`.
- `@map` e `@@map` para manter os nomes físicos das colunas/tabelas do esquema relacional.
- Um teste de conexão em `src/index.ts` que conta registros de algumas tabelas.

## 1. Pré-requisitos

- Node.js (recomendado: 22.18 ou superior) e npm.
- MySQL em execução.

Confirme as versões no terminal:

```bash
node --version
npm --version
```

## 2. Criar o banco de dados

No MySQL Workbench ou no terminal do MySQL, execute:

```sql
CREATE DATABASE lab05_compras CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Se o banco já existir, não precisa executar esse comando novamente.

## 3. Instalar as dependências

Abra o terminal na pasta deste projeto e execute:

```bash
npm install
```

## 4. Configurar as credenciais

No Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

No macOS/Linux:

```bash
cp .env.example .env
```

Abra `.env` e substitua `SUA_SENHA` pela senha do seu MySQL. Se o usuário, a senha, a porta ou o nome do banco forem diferentes, ajuste os valores correspondentes nas variáveis `DATABASE_URL`, `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_USER`, `DATABASE_PASSWORD` e `DATABASE_NAME`.

A senha na URL deve ser codificada para URL se contiver caracteres especiais, como `@`, `#` ou `/`.

## 5. Validar e criar as tabelas

Valide o arquivo Prisma:

```bash
npm run prisma:validate
```

Gere a primeira migration e aplique-a ao MySQL:

```bash
npm run prisma:migrate -- --name init
```

Gere o Prisma Client:

```bash
npm run prisma:generate
```

> Se o comando de migration já executar a geração do Client automaticamente, executar `prisma:generate` separadamente não causa problema.

## 6. Testar a conexão

```bash
npm run dev
```

Se a conexão estiver configurada e as migrations tiverem sido aplicadas, o terminal mostrará a quantidade de registros em categorias, subcategorias, produtos, clientes e compras.

## 7. Visualizar os dados

Para abrir o Prisma Studio:

```bash
npm run prisma:studio
```

## Comandos principais

| Comando | Finalidade |
|---|---|
| `npm run prisma:validate` | Verifica a sintaxe do schema Prisma |
| `npm run prisma:migrate -- --name init` | Cria/aplica uma migration de desenvolvimento |
| `npm run prisma:generate` | Gera o Prisma Client |
| `npm run dev` | Testa a conexão e consulta contagens |
| `npm run prisma:studio` | Abre uma interface visual para consultar os dados |
| `npm run typecheck` | Verifica os tipos TypeScript |

## Documentação oficial

- Prisma ORM — Quickstart com MySQL: https://www.prisma.io/docs/v7/prisma-orm/quickstart/mysql
- Prisma ORM — referência do schema: https://www.prisma.io/docs/orm/reference/prisma-schema-reference
