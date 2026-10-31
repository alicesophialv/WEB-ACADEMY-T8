import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";
import { Prisma } from "../generated/prisma/client.js";

type ProductData = { name?: string; price?: number; stock?: number };

// Valida o corpo da requisição. No update (partial = true) os campos são opcionais.
function validate(body: Record<string, unknown>, partial = false) {
    const errors: string[] = [];
    const data: ProductData = {};
    const { name, price, stock } = body;

    if (name !== undefined) {
        if (typeof name !== "string" || name.trim().length < 3) {
            errors.push("name deve ser uma string com pelo menos 3 caracteres");
        } else {
            data.name = name.trim();
        }
    } else if (!partial) errors.push("name é obrigatório");

    if (price !== undefined) {
        if (typeof price !== "number" || price < 0) {
            errors.push("price deve ser um número maior ou igual a zero");
        } else {
            data.price = price;
        }
    } else if (!partial) errors.push("price é obrigatório");

    if (stock !== undefined) {
        if (typeof stock !== "number" || !Number.isInteger(stock) || stock < 0) {
            errors.push("stock deve ser um inteiro maior ou igual a zero");
        } else {
            data.stock = stock;
        }
    }

    return { errors, data };
}

function handleError(err: unknown, res: Response) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if (err.code === "P2025") {
            return res.status(404).json({ error: "Produto não encontrado" });
        }
        if (err.code === "P2002") {
            return res.status(409).json({ error: "Já existe um produto com esse nome" });
        }
    }
    console.error(err);
    return res.status(500).json({ error: "Erro interno do servidor" });
}

const index = async (req: Request, res: Response) => {
    try {
        const products = await prisma.product.findMany({ orderBy: { name: "asc" } });
        res.json(products);
    } catch (err) {
        handleError(err, res);
    }
};

const create = async (req: Request, res: Response) => {
    const { errors, data } = validate(req.body ?? {});
    if (errors.length) return res.status(400).json({ errors });

    try {
        const product = await prisma.product.create({
            data: { name: data.name!, price: data.price!, stock: data.stock ?? 0 },
        });
        res.status(201).json(product);
    } catch (err) {
        handleError(err, res);
    }
};

const read = async (req: Request<{ id: string }>, res: Response) => {
    try {
        const product = await prisma.product.findUnique({ where: { id: req.params.id } });
        if (!product) return res.status(404).json({ error: "Produto não encontrado" });
        res.json(product);
    } catch (err) {
        handleError(err, res);
    }
};

const update = async (req: Request<{ id: string }>, res: Response) => {
    const { errors, data } = validate(req.body ?? {}, true);
    if (errors.length) return res.status(400).json({ errors });

    try {
        const product = await prisma.product.update({
            where: { id: req.params.id },
            data,
        });
        res.json(product);
    } catch (err) {
        handleError(err, res);
    }
};

const remove = async (req: Request<{ id: string }>, res: Response) => {
    try {
        await prisma.product.delete({ where: { id: req.params.id } });
        res.status(204).send();
    } catch (err) {
        handleError(err, res);
    }
};

export default { index, create, read, update, remove };
