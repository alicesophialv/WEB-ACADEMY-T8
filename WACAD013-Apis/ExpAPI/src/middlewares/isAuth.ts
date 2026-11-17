import type { Request, Response, NextFunction } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

// Só deixa passar usuários logados (qualquer tipo)
const isAuth = (req: Request, res: Response, next: NextFunction) => {
    if (req.session.userId) next();
    else res.status(StatusCodes.UNAUTHORIZED).json(ReasonPhrases.UNAUTHORIZED);
};

export default isAuth;
