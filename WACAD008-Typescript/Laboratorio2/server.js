const http = require("http");
const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config();

const PORT = process.env.PORT || 3000;

const diretorio = path.join(__dirname, "build");

const tiposMime = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".svg": "image/svg+xml"
};

const servidor = http.createServer((req, res) => {

    let caminho = req.url === "/"
        ? "/index.html"
        : req.url;

    const arquivo = path.join(diretorio, caminho);

    fs.readFile(arquivo, (erro, conteudo) => {

        if (erro) {
            res.writeHead(404, {
                "Content-Type": "text/plain; charset=utf-8"
            });

            res.end("Arquivo não encontrado.");
            return;
        }

        const extensao = path.extname(arquivo);

        const tipoMime =
            tiposMime[extensao] ||
            "application/octet-stream";

        res.writeHead(200, {
            "Content-Type": tipoMime
        });

        res.end(conteudo);
    });
});

servidor.listen(PORT, () => {
    console.log(`Servidor executando em http://localhost:${PORT}`);
});