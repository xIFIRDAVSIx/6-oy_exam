import { RequestHandler, Router } from "express";
import { addContact, deleteContact, getAllContacts, getOneContact } from "../controller/contact.controller";

const contactRouter = Router();


/**
 * @openapi
 * /get_all_contacts:
 *   get:
 *     tags:
 *       - Contact
 *     summary: Get all contacts
 *     responses:
 *       200:
 *         description: List of all contacts retrieved successfully
 *       500:
 *         description: Internal server error
 */
contactRouter.get('/get_all_contacts', getAllContacts as RequestHandler)


/**
 * @openapi
 * /get_one_contacts/{id}:
 *   get:
 *     tags:
 *       - Contact
 *     summary: Get one contact by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Contact ID
 *     responses:
 *       200:
 *         description: Contact retrieved successfully
 *       404:
 *         description: Contact not found
 *       500:
 *         description: Internal server error
 */
contactRouter.get('/get_one_contacts/:id', getOneContact as RequestHandler)


/**
 * @openapi
 * /add_contact:
 *   post:
 *     tags:
 *       - Contact
 *     summary: Add a new contact
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - telephone
 *               - message
 *             properties:
 *               username:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 example: johndoe@example.com
 *               telephone:
 *                 type: string
 *                 example: "+1 234 567 890"
 *               message:
 *                 type: string
 *                 example: Hello, I would like to know more about your services.
 *     responses:
 *       200:
 *         description: Contact created successfully
 *       401:
 *         description: Email already exists
 *       500:
 *         description: Internal server error
 */
contactRouter.post('/add_contact', addContact as RequestHandler)


/**
 * @openapi
 * /delete_contact/{id}:
 *   delete:
 *     tags:
 *       - Contact
 *     summary: Delete a contact by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Contact ID
 *     responses:
 *       200:
 *         description: Contact deleted successfully
 *       404:
 *         description: Contact not found
 *       500:
 *         description: Internal server error
 */
contactRouter.delete('/delete_contact/:id', deleteContact as RequestHandler)

export default contactRouter