const http = require("http")
const dotenv = require("dotenv")
dotenv.config({ path: `.env.${process.env.NODE_ENV}` })

const fs = require("fs")
const { createLink } = require("./util")

const path = require("path")

const diretorio = process.argv[2]
/*
let diretorio

process.argv.forEach((val, index) => {
    if (index === 2) {
        diretorio = val;
    }
});
*/ 

const PORT = process.env.PORT

const server = http.createServer((req, resp) => {
    if (req.url === "/") {
        fs.readdir(diretorio, function (err, arquivos) {
            if (err) throw new Error(err);
            resp.writeHead(200, {"content-type": "text/html; charset=UTF-8"});
            
            arquivos.forEach((arquivo) => {
                resp.write(createLink(arquivo));
            });
            resp.end();
        });

    } else {

        const nomeArquivo = decodeURIComponent(req.url.substring(1))
        const caminhoArquivo = path.join(diretorio, nomeArquivo)

        fs.readFile(caminhoArquivo, "utf8", function (err, conteudo) {
            if (err) {
                resp.writeHead(404, {"content-type": "text/plain; charset=UTF-8"})
                resp.end()
                return
            }

            resp.writeHead(200, {"content-type": "text/html; charset=UTF-8"})
            resp.write(`<a href="/">Voltar</a><br>`)
            resp.write(`<pre>${conteudo}</pre>`)
            resp.end()
        })
    }
});

server.listen(PORT);