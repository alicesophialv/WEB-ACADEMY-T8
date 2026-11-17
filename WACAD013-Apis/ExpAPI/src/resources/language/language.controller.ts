import type { Request, Response } from "express";
import type { ChangeLanguageDto } from "./language.types.js";

// Retorna a linguagem atual (lida do cookie enviado pelo cliente)
function index(req: Request, res: Response) {
    res.json({ lang: req.cookies.lang ?? "pt-BR" });
}

// Altera a linguagem, pedindo ao cliente que atualize o cookie "lang"
function changeLanguage(req: Request, res: Response) {
    const { lang } = req.body as ChangeLanguageDto;
    res.cookie("lang", lang);
    res.json({ lang });
}

export default { index, changeLanguage };
