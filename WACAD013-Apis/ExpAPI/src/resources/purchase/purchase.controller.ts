import type { Request, Response } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";
import { Prisma } from "../../generated/prisma/client.js";
import { UserTypes } from "../userType/userType.constants.js";
import {
    checkStock,
    createPurchase,
    getCartDetails,
    getPurchase,
    getUserPurchases,
} from "./purchase.service.js";
import { PurchaseError, type AddToCartDto } from "./purchase.types.js";

const purchaseErrors = (err: unknown, res: Response) => {
    if (err instanceof PurchaseError) {
        res.status(err.status).json({ msg: err.message });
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

// ---------- Carrinho (variável de sessão "cart") ----------

const showCart = async (req: Request, res: Response) => {
    try {
        res.status(StatusCodes.OK).json(await getCartDetails(req.session.cart ?? []));
    } catch (err) {
        purchaseErrors(err, res);
    }
};

// Adiciona um produto; se ele já estiver no carrinho, soma as quantidades
const addToCart = async (req: Request, res: Response) => {
    const { productId, quantity } = req.body as AddToCartDto;
    const cart = req.session.cart ?? [];
    const item = cart.find((i) => i.productId === productId);
    const newQuantity = (item?.quantity ?? 0) + quantity;
    try {
        await checkStock(productId, newQuantity);
        if (item) item.quantity = newQuantity;
        else cart.push({ productId, quantity });
        req.session.cart = cart;
        res.status(StatusCodes.OK).json(await getCartDetails(cart));
    } catch (err) {
        purchaseErrors(err, res);
    }
};

// Altera a quantidade de um produto que já está no carrinho
const updateCartItem = async (req: Request<{ productId: string }>, res: Response) => {
    const { productId } = req.params;
    const { quantity } = req.body as { quantity: number };
    const cart = req.session.cart ?? [];
    const item = cart.find((i) => i.productId === productId);
    if (!item) {
        return res.status(StatusCodes.NOT_FOUND).json({ msg: "Produto não está no carrinho" });
    }
    try {
        await checkStock(productId, quantity);
        item.quantity = quantity;
        req.session.cart = cart;
        res.status(StatusCodes.OK).json(await getCartDetails(cart));
    } catch (err) {
        purchaseErrors(err, res);
    }
};

const removeFromCart = async (req: Request<{ productId: string }>, res: Response) => {
    const cart = req.session.cart ?? [];
    const newCart = cart.filter((i) => i.productId !== req.params.productId);
    if (newCart.length === cart.length) {
        return res.status(StatusCodes.NOT_FOUND).json({ msg: "Produto não está no carrinho" });
    }
    req.session.cart = newCart;
    try {
        res.status(StatusCodes.OK).json(await getCartDetails(newCart));
    } catch (err) {
        purchaseErrors(err, res);
    }
};

const clearCart = (req: Request, res: Response) => {
    req.session.cart = [];
    res.status(StatusCodes.NO_CONTENT).send();
};

// ---------- Compras ----------

// Conclui a compra: salva os itens do carrinho no banco e esvazia o carrinho
const checkout = async (req: Request, res: Response) => {
    const cart = req.session.cart ?? [];
    if (cart.length === 0) {
        return res.status(StatusCodes.BAD_REQUEST).json({ msg: "O carrinho está vazio" });
    }
    try {
        const purchase = await createPurchase(req.session.userId!, cart);
        req.session.cart = [];
        res.status(StatusCodes.CREATED).json(purchase);
    } catch (err) {
        purchaseErrors(err, res);
    }
};

// Compras do usuário logado
const index = async (req: Request, res: Response) => {
    try {
        res.status(StatusCodes.OK).json(await getUserPurchases(req.session.userId!));
    } catch (err) {
        purchaseErrors(err, res);
    }
};

// Uma compra específica (só o dono ou um admin podem ver)
const read = async (req: Request<{ id: string }>, res: Response) => {
    try {
        const purchase = await getPurchase(req.params.id);
        const isOwner = purchase?.userId === req.session.userId;
        const isAdmin = req.session.userTypeId === UserTypes.ADMIN;
        if (!purchase || (!isOwner && !isAdmin)) {
            return res.status(StatusCodes.NOT_FOUND).send(ReasonPhrases.NOT_FOUND);
        }
        res.status(StatusCodes.OK).json(purchase);
    } catch (err) {
        purchaseErrors(err, res);
    }
};

export default {
    showCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    checkout,
    index,
    read,
};
