import type { Request, Response } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";
import { Prisma } from "../../generated/prisma/client.js";
import { createUser, findUserByEmail, findUserById } from "../user/user.service.js";
import { UserTypes } from "../userType/userType.constants.js";
import { checkCredentials } from "./auth.service.js";
import type { LoginDto, SignupDto } from "./auth.types.js";

const authErrors = (err: unknown, res: Response) => {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        res.status(StatusCodes.BAD_REQUEST).json({
            error: "Database Error",
            message: err.message,
        });
    } else {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            error: "Internal Server Error",
            message: "Something went wrong. Please try again later.",
        });
    }
};

// Cadastro feito pelo próprio cliente: só cria usuários CLIENT
const signup = async (req: Request, res: Response) => {
    const data = req.body as SignupDto;
    try {
        if (await findUserByEmail(data.email)) {
            return res.status(StatusCodes.CONFLICT).json({ msg: "E-mail já cadastrado" });
        }
        const user = await createUser({ ...data, userTypeId: UserTypes.CLIENT });
        res.status(StatusCodes.CREATED).json(user);
    } catch (err) {
        authErrors(err, res);
    }
};

const login = async (req: Request, res: Response) => {
    const data = req.body as LoginDto;
    try {
        const user = await checkCredentials(data);
        if (!user) {
            return res.status(StatusCodes.UNAUTHORIZED).send(ReasonPhrases.UNAUTHORIZED);
        }
        // Variáveis de sessão
        req.session.userId = user.id;
        req.session.userTypeId = user.userTypeId;
        res.status(StatusCodes.OK).send(ReasonPhrases.OK);
    } catch (err) {
        authErrors(err, res);
    }
};

const logout = (req: Request, res: Response) => {
    req.session.destroy((err) => {
        if (err) return authErrors(err, res);
        res.clearCookie("connect.sid");
        res.status(StatusCodes.OK).send(ReasonPhrases.OK);
    });
};

// Dados do usuário logado
const me = async (req: Request, res: Response) => {
    try {
        const user = await findUserById(req.session.userId!);
        if (!user) {
            return res.status(StatusCodes.NOT_FOUND).send(ReasonPhrases.NOT_FOUND);
        }
        res.status(StatusCodes.OK).json(user);
    } catch (err) {
        authErrors(err, res);
    }
};

export default { signup, login, logout, me };
