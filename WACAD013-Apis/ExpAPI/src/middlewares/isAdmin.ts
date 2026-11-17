import type { Request, Response, NextFunction } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";
import { UserTypes } from "../resources/userType/userType.constants.js";

// Só deixa passar usuários logados que sejam administradores
const isAdmin = (req: Request, res: Response, next: NextFunction) => {
    if (req.session.userTypeId === UserTypes.ADMIN) next();
    else res.status(StatusCodes.FORBIDDEN).json(ReasonPhrases.FORBIDDEN);
};

export default isAdmin;
