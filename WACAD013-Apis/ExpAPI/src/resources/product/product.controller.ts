import type { Request, Response } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";
import { Prisma } from "../../generated/prisma/client.js";
import {
    createProduct,
    getAllProducts,
    getProduct,
    productAlreadyExists,
    removeProduct,
    updateProduct,
} from "./product.service.js";
import type { CreateProductDto, UpdateProductDto } from "./product.types.js";

const handleError = (err: unknown, res: Response) => {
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
        const products = await getAllProducts();
        res.status(StatusCodes.OK).json(products);
    } catch (err) {
        handleError(err, res);
    }
};

const create = async (req: Request, res: Response) => {
    const newProduct = req.body as CreateProductDto;
    try {
        if (await productAlreadyExists(newProduct.name)) {
            return res.status(StatusCodes.CONFLICT).json({ msg: "Produto já existe" });
        }
        const product = await createProduct(newProduct);
        res.status(StatusCodes.CREATED).json(product);
    } catch (err) {
        handleError(err, res);
    }
};

const read = async (req: Request<{ id: string }>, res: Response) => {
    try {
        const product = await getProduct(req.params.id);
        if (!product) {
            return res.status(StatusCodes.NOT_FOUND).send(ReasonPhrases.NOT_FOUND);
        }
        res.status(StatusCodes.OK).json(product);
    } catch (err) {
        handleError(err, res);
    }
};

const update = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const data = req.body as UpdateProductDto;
    try {
        const product = await getProduct(id);
        if (!product) {
            return res.status(StatusCodes.NOT_FOUND).send(ReasonPhrases.NOT_FOUND);
        }
        // Não deixa renomear para o nome de outro produto já cadastrado
        if (data.name !== product.name && (await productAlreadyExists(data.name))) {
            return res.status(StatusCodes.CONFLICT).json({ msg: "Produto já existe" });
        }
        const updated = await updateProduct(id, data);
        res.status(StatusCodes.OK).json(updated);
    } catch (err) {
        handleError(err, res);
    }
};

const remove = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    try {
        if (!(await getProduct(id))) {
            return res.status(StatusCodes.NOT_FOUND).send(ReasonPhrases.NOT_FOUND);
        }
        await removeProduct(id);
        res.status(StatusCodes.NO_CONTENT).send();
    } catch (err) {
        handleError(err, res);
    }
};

export default { index, create, read, update, remove };
