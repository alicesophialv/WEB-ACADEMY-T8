import { Router } from "express";
import { loremIpsum } from "lorem-ipsum";
import mainController from "../controllers/main.js";
import productController from "../controllers/product.js";

const router = Router();

// Main Controller
router.get("/", mainController.index);
router.get("/lorem/:qtd", mainController.lorem);
router.get("/about", mainController.about);
router.get("/bemvindo/:nome", mainController.bemvindo);
router.get("/hb1", mainController.hb1);
router.get("/hb2", mainController.hb2);
router.get("/hb3", mainController.hb3);  
router.get("/hb4", mainController.hb4); 

// Products Controller
router.get("/products/", productController.index);
router.get("/products/create", productController.create);
router.post("/products/create", productController.create);
router.get("/products/read/:id", productController.read);
router.get("/products/update/:id", productController.update);
router.post("/products/update/:id", productController.update);
router.post("/products/remove/:id", productController.remove);

// User Controller

export default router;