import { Router } from "express";
import purchaseController from "./purchase.controller.js";
import { addToCartSchema, updateCartItemSchema } from "./purchase.schema.js";
import validate from "../../middlewares/validate.js";
import isAuth from "../../middlewares/isAuth.js";

const router = Router();

// Carrinho e compras exigem usuário logado
router.use(isAuth);

/**
 * @openapi
 * /purchases/cart:
 *   get:
 *     summary: Mostra o carrinho de compras
 *     tags: [Purchases]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Itens do carrinho com subtotais e total
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Cart'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 */
router.get("/cart", purchaseController.showCart);

/**
 * @openapi
 * /purchases/cart:
 *   post:
 *     summary: Adiciona um produto ao carrinho
 *     description: Se o produto já estiver no carrinho, as quantidades são somadas.
 *     tags: [Purchases]
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CartItemInput'
 *     responses:
 *       200:
 *         description: Carrinho atualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Cart'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       404:
 *         description: Produto não encontrado
 *       409:
 *         description: Estoque insuficiente
 *       422:
 *         $ref: '#/components/responses/ValidationError'
 */
router.post("/cart", validate(addToCartSchema), purchaseController.addToCart);

/**
 * @openapi
 * /purchases/cart:
 *   delete:
 *     summary: Esvazia o carrinho
 *     tags: [Purchases]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       204:
 *         description: Carrinho esvaziado
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 */
router.delete("/cart", purchaseController.clearCart);

/**
 * @openapi
 * /purchases/cart/{productId}:
 *   put:
 *     summary: Altera a quantidade de um produto do carrinho
 *     tags: [Purchases]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - name: productId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [quantity]
 *             properties:
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *                 example: 3
 *     responses:
 *       200:
 *         description: Carrinho atualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Cart'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       404:
 *         description: Produto não está no carrinho
 *       409:
 *         description: Estoque insuficiente
 *   delete:
 *     summary: Remove um produto do carrinho
 *     tags: [Purchases]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - name: productId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Carrinho atualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Cart'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       404:
 *         description: Produto não está no carrinho
 */
router.put("/cart/:productId", validate(updateCartItemSchema), purchaseController.updateCartItem);
router.delete("/cart/:productId", purchaseController.removeFromCart);

/**
 * @openapi
 * /purchases:
 *   get:
 *     summary: Lista as compras do usuário logado
 *     tags: [Purchases]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Compras do usuário
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Purchase'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *   post:
 *     summary: Conclui a compra
 *     description: Salva os itens do carrinho no banco, baixa o estoque e esvazia o carrinho.
 *     tags: [Purchases]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       201:
 *         description: Compra criada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Purchase'
 *       400:
 *         description: O carrinho está vazio
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       409:
 *         description: Estoque insuficiente
 */
router.get("/", purchaseController.index);
router.post("/", purchaseController.checkout);

/**
 * @openapi
 * /purchases/{id}:
 *   get:
 *     summary: Busca uma compra pelo id
 *     description: Só o dono da compra ou um administrador podem vê-la.
 *     tags: [Purchases]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Compra encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Purchase'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.get("/:id", purchaseController.read);

export default router;
