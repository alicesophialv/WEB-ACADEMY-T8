import type { Request, Response, NextFunction } from "express";

// Cria o cookie "lang" com o valor padrão pt-BR no primeiro acesso do usuário
const setLangCookie = (req: Request, res: Response, next: NextFunction) => {
    if (!("lang" in req.cookies)) res.cookie("lang", "pt-BR");
    next();
};

export default setLangCookie;
