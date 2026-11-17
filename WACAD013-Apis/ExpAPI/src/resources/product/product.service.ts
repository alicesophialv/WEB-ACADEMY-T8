import { prisma } from "../../utils/prismaClient.js";
import type { Product } from "../../generated/prisma/client.js";
import type { CreateProductDto, UpdateProductDto } from "./product.types.js";

export const getAllProducts = async (): Promise<Product[]> => {
    return await prisma.product.findMany({ orderBy: { name: "asc" } });
};

export const productAlreadyExists = async (name: string): Promise<boolean> => {
    return !!(await prisma.product.findUnique({ where: { name } }));
};

export const createProduct = async (product: CreateProductDto): Promise<Product> => {
    return await prisma.product.create({ data: product });
};

export const getProduct = async (id: string): Promise<Product | null> => {
    return await prisma.product.findUnique({ where: { id } });
};

export const updateProduct = async (
    id: string,
    product: UpdateProductDto,
): Promise<Product> => {
    return await prisma.product.update({ where: { id }, data: product });
};

export const removeProduct = async (id: string): Promise<Product> => {
    return await prisma.product.delete({ where: { id } });
};
