import { RequestHandler, Router } from 'express';
import { changePassword, login, logout, register, resendCode, verifyEmail } from '../controller/auth.controller';

const authRouter = Router();


/**
 * @openapi
 * /register:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Register a new user
 *     description: Register a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 example: Password123
 *     responses:
 *       201:
 *         description: Successful operation
 *       401:
 *         description: Email already exists
 *       500:
 *         description: Internal server error
 */
authRouter.post('/register', register as RequestHandler);


/**
 * @openapi
 * /verify:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Verify email address
 *     description: Confirms user's email with a verification code
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *             properties:
 *               email:
 *                 type: string
 *                 example: user@example.com
 *               otp:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Email verified successfully
 *       401:
 *         description: Invalid verification code
 *       500:
 *         description: Internal server error
 */
authRouter.post('/verify', verifyEmail as RequestHandler)


/**
 * @openapi
 * /resend_code:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Resend verification code
 *     description: Sends a new verification code to the user's email
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 example: user@example.com
 *     responses:
 *       200:
 *         description: Verification code resent successfully
 *       404:
 *         description: Email not found
 *       500:
 *         description: Internal server error
 */
authRouter.post('/resend_code', resendCode as RequestHandler)


/**
 * @openapi
 * /change_password:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Change password
 *     description: Allows a user to change their password
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - new_password
 *             properties:
 *               email:
 *                 type: string
 *                 example: user@example.com
 *               new_password:
 *                 type: string
 *                 example: NewPassword123
 *     responses:
 *       200:
 *         description: Password changed successfully
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
authRouter.post('/change_password', changePassword as RequestHandler)


/**
 * @openapi
 * /login:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Login
 *     description: Authenticates a user and returns a token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 example: Password123
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid email or password
 *       500:
 *         description: Internal server error
 */
authRouter.post('/login', login as RequestHandler)


/**
 * @openapi
 * /logout:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Logout
 *     description: Logs the user out by clearing authentication cookies or tokens
 *     responses:
 *       200:
 *         description: Logout successful
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
authRouter.post('/logout', logout as RequestHandler)

export default authRouter;