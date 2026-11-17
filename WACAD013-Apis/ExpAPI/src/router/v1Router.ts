import { Router } from "express";
import productRouter from "../resources/product/product.router.js";
import languageRouter from "../resources/language/language.router.js";
import userRouter from "../resources/user/user.router.js";
import authRouter from "../resources/auth/auth.router.js";
import purchaseRouter from "../resources/purchase/purchase.router.js";

const router = Router();

router.use("/products", productRouter);
router.use("/languages", languageRouter);
router.use("/users", userRouter);
router.use("/auth", authRouter);
router.use("/purchases", purchaseRouter);

export default router;
