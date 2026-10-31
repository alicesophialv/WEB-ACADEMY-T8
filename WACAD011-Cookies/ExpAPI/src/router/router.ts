import { Router } from "express";
import productController from "../controllers/product.js";

const router = Router();

// Products Controller
router.get("/products", productController.index);
router.post("/products", productController.create);
router.get("/products/:id", productController.read);
router.put("/products/:id", productController.update);
router.delete("/products/:id", productController.remove);

export default router;
