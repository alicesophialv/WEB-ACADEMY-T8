# Node2

## Configuração do ambiente

Nesta atividade, foram utilizados arquivos `.env` separados para os ambientes de desenvolvimento e produção:

- `.env.development`: porta **7777**
- `.env.production`: porta **3000**

O arquivo utilizado durante a execução é definido de acordo com a variável `NODE_ENV`.

## Uso do cross-env

Foi utilizada a biblioteca **cross-env** nos scripts do `package.json` devido ao sistema operacional Windows.

O `cross-env` permite definir a variável de ambiente `NODE_ENV` de forma compatível com diferentes sistemas operacionais.

Os scripts utilizados são:

```json
"scripts": {
  "start": "cross-env NODE_ENV=development nodemon index.js",
  "start:prod": "cross-env NODE_ENV=production node index.js"
}
```

## Execução em ambiente de desenvolvimento

Para iniciar a aplicação em ambiente de desenvolvimento, execute:

```bash
npm start ./public
```

Nesse ambiente, o arquivo `.env.development` é utilizado e o servidor é executado na porta **7777**.

Acesse no navegador:

```text
http://localhost:7777
```

## Execução em ambiente de produção

Para iniciar a aplicação em ambiente de produção, execute:

```bash
npm run start:prod ./public
```

Nesse ambiente, o arquivo `.env.production` é utilizado e o servidor é executado na porta **3000**.

Acesse no navegador:

```text
http://localhost:3000
```
