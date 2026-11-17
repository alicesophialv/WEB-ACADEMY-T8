import "express-session";
import type { CartItem } from "../resources/purchase/purchase.types.js";

declare module "express-session" {
    interface SessionData {
        userId: string;
        userTypeId: string;
        cart: CartItem[];
    }
}
