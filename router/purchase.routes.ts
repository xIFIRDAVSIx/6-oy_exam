import { RequestHandler, Router } from "express";
import { addPurchase, getAllPurchases, getAllReturnedPurchases, getOnePurchase, returnPurchase,  } from "../controller/purchase.controller";

const purchaseRouter = Router();


/**
 * @openapi
 * /get_all_purchases:
 *   get:
 *     tags:
 *       - Purchases
 *     summary: Get all 
 *     description: Returns a list of all purchases
 *     responses:
 *       200:
 *         description: List of purchases
 *       500:
 *         description: Internal server error
 */
purchaseRouter.get("/get_all_purchases", getAllPurchases as RequestHandler);


/**
 * @openapi
 * /get_one_purchase/{id}:
 *   get:
 *     tags:
 *       - Purchases
 *     summary: Get one purchase by ID
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Purchase retrieved successfully
 *       404:
 *         description: Purchase not found
 *       500:
 *         description: Internal server error
 */
purchaseRouter.get("/get_one_purchase/:id", getOnePurchase as RequestHandler);


/**
 * @openapi
 * /get_all_returns:
 *   get:
 *     tags:
 *       - Purchases
 *     summary: Get all returned purchases
 *     description: Returns a list of all returned purchases
 *     responses:
 *       200:
 *         description: List of returned purchases
 *       500:
 *         description: Internal server error
 */
purchaseRouter.get("/get_all_returns", getAllReturnedPurchases as RequestHandler);


/**
 * @openapi
 * /add_purchase:
 *   post:
 *     tags:
 *       - Purchases
 *     summary: Add a new purchase
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *               - quantity
 *             properties:
 *               productId:
 *                 type: number
 *                 example: 5
 *               quantity:
 *                 type: number
 *                 example: 2
 *     responses:
 *       201:
 *         description: Purchase created successfully
 *       500:
 *         description: Internal server error
 */
purchaseRouter.post("/add_purchase", addPurchase as RequestHandler);


/**
 * @openapi
 * /return_purchase/{id}:
 *   patch:
 *     tags:
 *       - Purchases
 *     summary: Return purchase by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Purchase returned
 *       404:
 *         description: Purchase not found
 *       500:
 *         description: Server error
 */
purchaseRouter.patch("/return_purchase/:id", returnPurchase as RequestHandler);


export default purchaseRouter;