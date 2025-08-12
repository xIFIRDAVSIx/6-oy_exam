import { RequestHandler, Router } from "express";
import { getAllCart, getOneCart, addCart, updateCart, deleteCart } from "../controller/cart.controller";

const cartRouter = Router();


/**
 * @openapi
 * /get_all_carts:
 *   get:
 *     tags:
 *       - Cart
 *     summary: Get all carts
 *     description: Returns a list of all carts
 *     responses:
 *       200:
 *         description: List of carts retrieved successfully
 *       500:
 *         description: Internal server error
 */
cartRouter.get("/get_all_carts", getAllCart as RequestHandler);


/**
 * @openapi
 * /get_one_cart/{id}:
 *   get:
 *     tags:
 *       - Cart
 *     summary: Get one cart by ID
 *     description: Returns a single cart
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Cart retrieved successfully
 *       404:
 *         description: Cart not found
 *       500:
 *         description: Internal server error
 */
cartRouter.get("/get_one_cart/:id", getOneCart as RequestHandler);


/**
 * @openapi
 * /add_cart:
 *   post:
 *     tags:
 *       - Cart
 *     summary: Add a new cart
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: integer
 *                 example: 5
 *               quantity:
 *                 type: integer
 *                 example: 2
 *     responses:
 *       201:
 *         description: Cart created successfully
 *       500:
 *         description: Internal server error
 */
cartRouter.post("/add_cart", addCart as RequestHandler);


/**
 * @openapi
 * /update_cart/{id}:
 *   put:
 *     tags:
 *       - Cart
 *     summary: Update cart by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 3
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: integer
 *                 example: 7
 *               quantity:
 *                 type: integer
 *                 example: 4
 *     responses:
 *       200:
 *         description: Cart updated successfully
 *       404:
 *         description: Cart not found
 *       500:
 *         description: Internal server error
 */
cartRouter.put("/update_cart/:id", updateCart as RequestHandler);


/**
 * @openapi
 * /delete_cart/{id}:
 *   delete:
 *     tags:
 *       - Cart
 *     summary: Delete cart by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 2
 *     responses:
 *       200:
 *         description: Cart deleted successfully
 *       404:
 *         description: Cart not found
 *       500:
 *         description: Internal server error
 */
cartRouter.delete("/delete_cart/:id", deleteCart as RequestHandler);

export default cartRouter;