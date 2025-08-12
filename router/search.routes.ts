import { RequestHandler, Router } from "express";
import { searchProducts } from "../controller/search.controller";

const searchRouter = Router();


/**
 * @openapi
 * /search_products:
 *   get:
 *     tags:
 *       - Search
 *     summary: Search products by query
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         required: true
 *         description: Search keyword
 *         example: name
 *     responses:
 *       200:
 *         description: List of matching products
 *       400:
 *         description: Missing or invalid search query
 *       500:
 *         description: Internal server error
 */
searchRouter.get("/search_products", searchProducts as RequestHandler);

export default searchRouter;