import { RequestHandler, Router } from "express";
import { getAllWishlist, getOneWishlist, addWishlist, deleteWishlist } from "../controller/wishlist.controller";

const wishlistRouter = Router();


/**
 * @openapi
 * /get_all_wishlists:
 *   get:
 *     tags:
 *       - Wishlist
 *     summary: Get all wishlists
 *     responses:
 *       200:
 *         description: List of wishlists
 *       500:
 *         description: Internal server error
 */
wishlistRouter.get("/get_all_wishlists", getAllWishlist as RequestHandler);


/**
 * @openapi
 * /get_one_wishlist/{id}:
 *   get:
 *     tags:
 *       - Wishlist
 *     summary: Get one wishlist by ID
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Wishlist details
 *       404:
 *         description: Wishlist not found
 *       500:
 *         description: Internal server error
 */
wishlistRouter.get("/get_one_wishlist/:id", getOneWishlist as RequestHandler);


/**
 * @openapi
 * /add_wishlist:
 *   post:
 *     tags:
 *       - Wishlist
 *     summary: Add a new wishlist
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - productId
 *             properties:
 *               userId:
 *                 type: integer
 *                 example: 1
 *               productId:
 *                 type: integer
 *                 example: 5
 *     responses:
 *       201:
 *         description: Wishlist created successfully
 *       500:
 *         description: Internal server error
 */
wishlistRouter.post("/add_wishlist", addWishlist as RequestHandler);


/**
 * @openapi
 * /delete_wishlists/{id}:
 *   delete:
 *     tags:
 *       - Wishlist
 *     summary: Delete a wishlist by ID
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Wishlist deleted successfully
 *       404:
 *         description: Wishlist not found
 *       500:
 *         description: Internal server error
 */
wishlistRouter.delete("/delete_wishlists/:id", deleteWishlist as RequestHandler);

export default wishlistRouter;