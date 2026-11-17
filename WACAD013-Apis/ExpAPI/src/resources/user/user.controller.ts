import type { Request, Response } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";
import { Prisma } from "../../generated/prisma/client.js";
import {
    createUser,
    deleteUser,
    findUserByEmail,
    findUserById,
    getAllUsers,
    updateUser,
} from "./user.service.js";
import type { CreateUserDto, UpdateUserDto } from "./user.types.js";

const userErrors = (err: unknown, res: Response) => {
    if (err instanceof Prisma.PrismaClientValidationError) {
        res.status(StatusCodes.BAD_REQUEST).json({
            error: "Validation Error",
            message: "The data provided is invalid.",
        });
    } else if (err instanceof Prisma.PrismaClientKnownRequestError) {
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

const index = async (req: Request, res: Response) => {
    try {
        res.status(StatusCodes.OK).json(await getAllUsers());
    } catch (err) {
        userErrors(err, res);
    }
};

const create = async (req: Request, res: Response) => {
    const data = req.body as CreateUserDto;
    try {
        if (await findUserByEmail(data.email)) {
            return res.status(StatusCodes.CONFLICT).json({ msg: "E-mail já cadastrado" });
        }
        const user = await createUser(data);
        res.status(StatusCodes.CREATED).json(user);
    } catch (err) {
        userErrors(err, res);
    }
};

const read = async (req: Request<{ id: string }>, res: Response) => {
    try {
        const user = await findUserById(req.params.id);
        if (!user) {
            return res.status(StatusCodes.NOT_FOUND).send(ReasonPhrases.NOT_FOUND);
        }
        res.status(StatusCodes.OK).json(user);
    } catch (err) {
        userErrors(err, res);
    }
};

const update = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const data = req.body as UpdateUserDto;
    try {
        if (!(await findUserById(id))) {
            return res.status(StatusCodes.NOT_FOUND).send(ReasonPhrases.NOT_FOUND);
        }
        // Não deixa usar o e-mail de outro usuário já cadastrado
        const other = await findUserByEmail(data.email);
        if (other && other.id !== id) {
            return res.status(StatusCodes.CONFLICT).json({ msg: "E-mail já cadastrado" });
        }
        res.status(StatusCodes.OK).json(await updateUser(id, data));
    } catch (err) {
        userErrors(err, res);
    }
};

const remove = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    try {
        if (!(await findUserById(id))) {
            return res.status(StatusCodes.NOT_FOUND).send(ReasonPhrases.NOT_FOUND);
        }
        await deleteUser(id);
        res.status(StatusCodes.NO_CONTENT).send();
    } catch (err) {
        userErrors(err, res);
    }
};

export default { index, create, read, update, remove };
