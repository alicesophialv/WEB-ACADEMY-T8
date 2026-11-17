import { StatusCodes } from "http-status-codes";
import { prisma } from "../../utils/prismaClient.js";
import { getProduct } from "../product/product.service.js";
import { PurchaseError, type CartItem } from "./purchase.types.js";

// Devolve os itens do carrinho com os dados do produto e o subtotal de cada um
export const getCartDetails = async (cart: CartItem[]) => {
    const products = await prisma.product.findMany({
        where: { id: { in: cart.map((i) => i.productId) } },
    });
    const items = cart.map((item) => {
        const product = products.find((p) => p.id === item.productId);
        const price = product ? Number(product.price) : 0;
        return {
            productId: item.productId,
            name: product?.name ?? null,
            price,
            quantity: item.quantity,
            subtotal: Number((price * item.quantity).toFixed(2)),
        };
    });
    const total = Number(items.reduce((sum, i) => sum + i.subtotal, 0).toFixed(2));
    return { items, total };
};

// Confere se o produto existe e se há estoque para a quantidade desejada
export const checkStock = async (productId: string, quantity: number) => {
    const product = await getProduct(productId);
    if (!product) {
        throw new PurchaseError("Produto não encontrado", StatusCodes.NOT_FOUND);
    }
    if (quantity > product.stock) {
        throw new PurchaseError(
            `Estoque insuficiente para "${product.name}" (disponível: ${product.stock})`,
            StatusCodes.CONFLICT,
        );
    }
};

// Conclui a compra: cria a Purchase com seus itens e baixa o estoque, tudo
// numa transação (se algum item falhar, nada é salvo)
export const createPurchase = async (userId: string, cart: CartItem[]) => {
    return await prisma.$transaction(async (tx) => {
        const items = [];
        for (const item of cart) {
            // Só decrementa se ainda houver estoque suficiente
            const { count } = await tx.product.updateMany({
                where: { id: item.productId, stock: { gte: item.quantity } },
                data: { stock: { decrement: item.quantity } },
            });
            const product = await tx.product.findUnique({ where: { id: item.productId } });
            if (!product) {
                throw new PurchaseError("Produto não encontrado", StatusCodes.NOT_FOUND);
            }
            if (count === 0) {
                throw new PurchaseError(
                    `Estoque insuficiente para "${product.name}" (disponível: ${product.stock})`,
                    StatusCodes.CONFLICT,
                );
            }
            items.push({
                productId: item.productId,
                quantity: item.quantity,
                price: product.price,
            });
        }
        return await tx.purchase.create({
            data: { userId, items: { create: items } },
            include: { items: true },
        });
    });
};

export const getUserPurchases = async (userId: string) => {
    return await prisma.purchase.findMany({
        where: { userId },
        include: { items: { include: { product: { select: { name: true } } } } },
        orderBy: { createdAt: "desc" },
    });
};

export const getPurchase = async (id: string) => {
    return await prisma.purchase.findUnique({
        where: { id },
        include: { items: { include: { product: { select: { name: true } } } } },
    });
};
