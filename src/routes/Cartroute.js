import express from 'express';
import Authmiddleware from '../middlewares/Authmiddleware.js';
import { Addtocart, Getallcartdata, getmycartdata, Removecart, Clearitem } from '../controllers/Cartcontroller.js';
import Ratelimit from '../models/Ratelimit.js';


const Cartroute = express.Router();

/**
 * @swagger
 * /api/auth/v3/cart/addtocart:
 *   post:
 *     summary: Add Product to Cart
 *     description: Add a product (by weight/variant) to the logged-in user's cart. If the same product and weight is already in the cart, its quantity is increased. Price and stock are verified from the Product service.
 *     tags:
 *       - Cart
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *               - name
 *               - weight
 *             properties:
 *               productId:
 *                 type: string
 *                 example: 665f1c2e8a1b2c3d4e5f6a7b
 *               name:
 *                 type: string
 *                 example: Organic Tomatoes
 *               weight:
 *                 type: string
 *                 description: Variant weight, must match a variant of the product
 *                 example: 500g
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *                 default: 1
 *                 example: 1
 *     responses:
 *       200:
 *         description: Product added to cart
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Product added to cart !!!
 *                 data:
 *                   $ref: '#/components/schemas/Cart'
 *       400:
 *         description: Missing field, quantity below 1, weight not available, or not enough stock
 *       401:
 *         description: Unauthorized - token missing or invalid
 *       404:
 *         description: Product not found
 *       429:
 *         description: Too many requests (rate limit)
 *       500:
 *         description: Internal server error
 */
Cartroute.post("/cart/addtocart",
    Ratelimit(
        60 * 1000,      // 1 minute window
        20,              // 20 attempts
        5 * 60 * 1000   // 5 minute cooldown
    ), Authmiddleware, Addtocart);

/**
 * @swagger
 * /api/auth/v3/cart/remove:
 *   post:
 *     summary: Decrease Cart Item Quantity
 *     description: Decrease the quantity of a cart item by 1. When the quantity reaches 0 the item is removed, and when no items are left the cart is deleted.
 *     tags:
 *       - Cart
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *               - weight
 *             properties:
 *               productId:
 *                 type: string
 *                 example: 665f1c2e8a1b2c3d4e5f6a7b
 *               weight:
 *                 type: string
 *                 example: 500g
 *     responses:
 *       200:
 *         description: Quantity decreased, item removed, or cart is now empty (data is null)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Quantity decreased! Remaining: 1"
 *                 data:
 *                   $ref: '#/components/schemas/Cart'
 *                 total:
 *                   type: integer
 *                   description: Number of items left in the cart
 *                   example: 1
 *       400:
 *         description: productId or weight missing
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Cart not found or item not found in cart
 *       429:
 *         description: Too many requests (rate limit)
 *       500:
 *         description: Internal server error
 */
// product remove from cart
Cartroute.post("/cart/remove", Ratelimit(
    60 * 1000,      // 1 minute window
    20,              // 20 attempts
    5 * 60 * 1000   // 5 minute cooldown
), Authmiddleware, Removecart);

// in count of product
// Cartroute.post("/cart/incquantity", Authmiddleware, incresequantity);

/**
 * @swagger
 * /api/auth/v3/cart/all:
 *   get:
 *     summary: Get Cart Items
 *     description: Get the logged-in user's cart with all items and the total amount.
 *     tags:
 *       - Cart
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Cart fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Cart'
 *                 total:
 *                   type: integer
 *                   description: Number of items in the cart
 *                   example: 2
 *       400:
 *         description: Cart is empty
 *       401:
 *         description: Unauthorized
 *       429:
 *         description: Too many requests (rate limit)
 *       500:
 *         description: Internal server error
 */
// get all cart items
Cartroute.get("/cart/all", Ratelimit(
    60 * 1000,      // 1 minute window
    30,              // 30 attempts
    5 * 60 * 1000   // 5 minute cooldown
), Authmiddleware, Getallcartdata);

/**
 * @swagger
 * /api/auth/v3/cart/mycart/{userId}:
 *   get:
 *     summary: Get Cart by User ID
 *     description: Get the cart of the given user ID.
 *     tags:
 *       - Cart
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *         example: 665f1c2e8a1b2c3d4e5f0001
 *     responses:
 *       200:
 *         description: Cart fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Cart'
 *                 total:
 *                   type: integer
 *                   example: 2
 *       400:
 *         description: User ID missing or cart is empty
 *       401:
 *         description: Unauthorized
 *       429:
 *         description: Too many requests (rate limit)
 *       500:
 *         description: Internal server error
 */
// get my cart data
Cartroute.get("/cart/mycart/:userId", Ratelimit(
    60 * 1000,      // 1 minute window
    30,              // 30 attempts
    5 * 60 * 1000   // 5 minute cooldown
), Authmiddleware, getmycartdata);

/**
 * @swagger
 * /api/auth/v3/cart/clear/{productId}:
 *   delete:
 *     summary: Remove Product from Cart
 *     description: Remove a product completely from the cart, whatever its quantity. Pass the optional weight query parameter to remove only that variant. If the cart becomes empty it is deleted.
 *     tags:
 *       - Cart
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *         description: Product ID
 *         example: 665f1c2e8a1b2c3d4e5f6a7b
 *       - in: query
 *         name: weight
 *         required: false
 *         schema:
 *           type: string
 *         description: Only remove this variant (if omitted, every variant of the product is removed)
 *         example: 500g
 *     responses:
 *       200:
 *         description: Product removed, or cart is now empty (data is null)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Product removed from cart successfully
 *                 data:
 *                   $ref: '#/components/schemas/Cart'
 *                 total:
 *                   type: integer
 *                   example: 1
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Cart not found or item not found in cart
 *       429:
 *         description: Too many requests (rate limit - 3 per minute)
 *       500:
 *         description: Internal server error
 */
// clear cart selected items
Cartroute.delete("/cart/clear/:productId", Ratelimit(
    60 * 1000,      // 1 minute window
    3,              // 3 attempts
    5 * 60 * 1000   // 5 minute cooldown
), Authmiddleware, Clearitem)

export default Cartroute;