import { RequestHandler, Router } from "express";
import { getAllProducts, getOneProduct, addProduct, updateProduct, deleteProduct, bestSellingProducts, getFlashSales, addFlashSale, updateFlashSale, deleteFlashSales } from "../controller/products.controller";

const productRouter = Router();


/**
 * @openapi
 * /get_all_products:
 *   get:
 *     tags:
 *       - Products
 *     summary: Get all products
 *     description: Returns a list of all products
 *     responses:
 *       200:
 *         description: List of products
 *       500:
 *         description: Internal server error
 */
productRouter.get("/get_all_products", getAllProducts as RequestHandler);


/**
 * @openapi
 * /get_one_product/{id}:
 *   get:
 *     tags:
 *       - Products
 *     summary: Get one product by ID
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Product details
 *       404:
 *         description: Product not found
 *       500:
 *         description: Internal server error
 */
productRouter.get("/get_one_product/:id", getOneProduct as RequestHandler);


/**
 * @openapi
 * /add_product:
 *   post:
 *     tags:
 *       - Products
 *     summary: Add a new product
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *               - price
 *               - color
 *               - category
 *               - quantity
 *               - image
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               color:
 *                 type: string
 *               category:
 *                 type: string
 *               quantity:
 *                 type: number
 *               image:
 *                 type: string
 *     responses:
 *       201:
 *         description: Product added successfully
 *       500:
 *         description: Internal server error
 */
productRouter.post("/add_product", addProduct as RequestHandler);


/**
 * @openapi
 * /update_product/{id}:
 *   put:
 *     tags:
 *       - Products
 *     summary: Update a product by ID
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               color: 
 *                 type: string
 *               category:
 *                 type: string
 *               quantity:
 *                 type: number
 *               image:
 *                 type: string
 *     responses:
 *       200:
 *         description: Product updated successfully
 *       404:
 *         description: Product not found
 *       500:
 *         description: Internal server error
 */
productRouter.put("/update_product/:id", updateProduct as RequestHandler);


/**
 * @openapi
 * /delete_product/{id}:
 *   delete:
 *     tags:
 *       - Products
 *     summary: Delete a product by ID
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product deleted successfully
 *       404:
 *         description: Product not found
 *       500:
 *         description: Internal server error
 */
productRouter.delete("/delete_product/:id", deleteProduct as RequestHandler);


/**
 * @openapi
 * /best_selling_products:
 *   get:
 *     tags:
 *       - Products
 *     summary: Get best selling products
 *     description: Returns a list of top-selling products
 *     responses:
 *       200:
 *         description: List of best selling products
 *       500:
 *         description: Internal server error
 */
productRouter.get("/best_selling_products", bestSellingProducts as RequestHandler);


/**
 * @openapi
 * /get_flash_sales:
 *   get:
 *     tags:
 *       - Flash Sales
 *     summary: Get all flash sales
 *     responses:
 *       200:
 *         description: List of flash sales
 *       500:
 *         description: Internal server error
 */
productRouter.get('/get_flash_sales', getFlashSales as RequestHandler);


/**
 * @openapi
 * /add_flash_sales/{id}:
 *   post:
 *     tags:
 *       - Flash Sales
 *     summary: Add product to flash sales
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - flashSales
 *               - startDate
 *               - endDate
 *             properties:
 *               flashSales:
 *                 type: number
 *                 example: 999
 *               startDate:
 *                 type: string
 *                 format: date-time
 *                 example: 2025-08-12T10:00:00Z
 *               endDate:
 *                 type: string
 *                 format: date-time
 *                 example: 2025-08-14T10:00:00Z
 *     responses:
 *       201:
 *         description: Flash sale added successfully
 *       500:
 *         description: Internal server error
 */
productRouter.post('/add_flash_sales/:id', addFlashSale as RequestHandler);


/**
 * @openapi
 * /update_flash_sales/{id}:
 *   patch:
 *     tags:
 *       - Flash Sales
 *     summary: Update a flash sale
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               flashSales:
 *                 type: number
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               endDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       200:
 *         description: Flash sale updated successfully
 *       404:
 *         description: Flash sale not found
 *       500:
 *         description: Internal server error
 */
productRouter.patch('/update_flash_sales/:id', updateFlashSale as RequestHandler);


/**
 * @openapi
 * /delete_flash_sales/{id}:
 *   delete:
 *     tags:
 *       - Flash Sales
 *     summary: Delete a flash sale
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Flash sale deleted successfully
 *       404:
 *         description: Flash sale not found
 *       500:
 *         description: Internal server error
 */
productRouter.delete('/delete_flash_sales/:id', deleteFlashSales as RequestHandler);

export default productRouter;