import { Router } from "express";
import productController from "./product.controller.js";
import schema from "./product.schema.js";
import validate from "../../middlewares/validate.js";

const router = Router();

// Product controller
router.get("/", productController.index);
router.post("/", validate(schema), productController.create);
router.get("/:id", productController.read);
router.put("/:id", validate(schema), productController.update);
router.delete("/:id", productController.remove);

export default router;
