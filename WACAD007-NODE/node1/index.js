const http = require("http")
const fs = require("fs")
const diretorio = process.argv[2]

fs.readdir(diretorio, function (err, arquivos) {
    if (err) throw new Error(err)

    const server = http.createServer((req, resp) => {
        resp.writeHead(200, { "content-type": "text/html;charset=UTF-8"})
        arquivos.forEach((arquivo) => {
            resp.write(`${arquivo}<br>`);
        });
        resp.end()
    });

server.listen(7777)
});