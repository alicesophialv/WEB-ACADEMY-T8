import { Router } from "express";
import authController from "./auth.controller.js";
import { loginSchema, signupSchema } from "./auth.schema.js";
import validate from "../../middlewares/validate.js";
import isAuth from "../../middlewares/isAuth.js";

const router = Router();

/**
 * @openapi
 * /auth/signup:
 *   post:
 *     summary: Registro de novos clientes
 *     description: Cria sempre um usuário do tipo client.
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Signup'
 *     responses:
 *       201:
 *         description: Cliente criado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       409:
 *         description: E-mail já cadastrado
 *       422:
 *         $ref: '#/components/responses/ValidationError'
 */
router.post("/signup", validate(signupSchema), authController.signup);

/**
 * @openapi
 * /auth/login:
 *   post:
 *     summary: Login de usuários
 *     description: Cria as variáveis de sessão userId e userTypeId e devolve o cookie connect.sid.
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Login'
 *     responses:
 *       200:
 *         description: Login efetuado
 *       401:
 *         description: E-mail ou senha incorretos
 *       422:
 *         $ref: '#/components/responses/ValidationError'
 */
router.post("/login", validate(loginSchema), authController.login);

/**
 * @openapi
 * /auth/logout:
 *   post:
 *     summary: Logout do usuário logado
 *     tags: [Auth]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Sessão encerrada
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 */
router.post("/logout", isAuth, authController.logout);

/**
 * @openapi
 * /auth/me:
 *   get:
 *     summary: Dados do usuário logado
 *     tags: [Auth]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Usuário logado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 */
router.get("/me", isAuth, authController.me);

export default router;
