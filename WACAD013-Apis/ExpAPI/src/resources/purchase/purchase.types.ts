// Item do carrinho de compras, guardado na variável de sessão "cart"
export interface CartItem {
    productId: string;
    quantity: number;
}

export type AddToCartDto = CartItem;

// Erro de regra de negócio (produto inexistente, estoque insuficiente, ...)
export class PurchaseError extends Error {
    constructor(
        message: string,
        public status: number,
    ) {
        super(message);
    }
}
