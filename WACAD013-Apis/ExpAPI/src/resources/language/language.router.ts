import { Router } from "express";
import languageController from "./language.controller.js";
import schema from "./language.schema.js";
import validate from "../../middlewares/validate.js";

const router = Router();

/**
 * @openapi
 * /languages:
 *   get:
 *     summary: Mostra a linguagem atual (cookie lang)
 *     tags: [Languages]
 *     responses:
 *       200:
 *         description: Linguagem atual
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Language'
 */
router.get("/", languageController.index);

/**
 * @openapi
 * /languages/change:
 *   post:
 *     summary: Troca a linguagem (atualiza o cookie lang)
 *     tags: [Languages]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Language'
 *     responses:
 *       200:
 *         description: Linguagem alterada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Language'
 *       422:
 *         $ref: '#/components/responses/ValidationError'
 */
router.post("/change", validate(schema), languageController.changeLanguage);

export default router;
