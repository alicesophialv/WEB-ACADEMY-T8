import { type Request, type Response } from "express";
import { loremIpsum } from "lorem-ipsum";


const index = (req: Request, res: Response) => {
    res.statusCode = 200;
    res.json({
        name: "Instituto de Computação",
        foundation: "2011",
    });
};

const lorem = (req: Request, res: Response) => {
    const quantidade = Number(req.params.qtd);

    const texto = loremIpsum({
        count: quantidade,
        units: "paragraphs",
        format: "html",
    });

    res.send(texto);
};

const about = (req: Request, res: Response) => {
    res.send("Página about");
};

const bemvindo = (req: Request, res: Response) => {
    const nome = req.params.nome;
    res.send(`Bem-vindo, ${nome}`);
};

const hb1 = (req: Request, res: Response) => {
    const ufam = "Universidade Federal do Amazonas";
    res.render("hb1", {
        ufam
    });
}

const hb2 = (req: Request, res: Response) => {
    res.render("hb2", {
        poweredByNode: false,
        message: "Agradeça ao Ryan Dahl"
    });
};

const hb3 = (req: Request, res: Response) => {
    const profs = [
        { name: "Eduardo Feitosa", room: "2342" },
        { name: "Tayana Conte", room: "1834" },
        { name: "Leandro Galvão", room: "2347" },
        { name: "Edleno Moura", room: "6346" },
    ];
    res.render("hb3", {
        profs
    });
};

const hb4 = (req: Request, res: Response) => {
    const technologies = [
        { name: "Express", type: "Framework", poweredByNodejs: true },
        { name: "Laravel", type: "Framework", poweredByNodejs: false },
        { name: "React", type: "Library", poweredByNodejs: true },
        { name: "Handlebars", type: "Engine View", poweredByNodejs: true },
        { name: "Django", type: "Framework", poweredByNodejs: false },
        { name: "Docker", type: "Virtualization", poweredByNodejs: false },
        { name: "Sequelize", type: "ORM tool", poweredByNodejs: true },
    ];

    res.render("hb4", {
        technologies
    });
};

export default { index, lorem, about, bemvindo, hb1, hb2, hb3, hb4 };