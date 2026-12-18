import express from 'express';
import Authmiddleware from '../middlewares/Authmiddleware.js';
import { clearfromwishlist, createwhichlist, getallitems, removewhichlist } from '../controllers/Whichlistcontroller.js';

const Whichlistroute = express.Router();

/**
 * @swagger
 * /api/auth/v3/wishlist/add:
 *   post:
 *     summary: Add Product to Wishlist
 *     description: Add a product (by weight/variant) to the logged-in user's wishlist. If it is already there, its quantity is increased.
 *     tags:
 *       - Wishlist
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
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *                 default: 1
 *                 example: 1
 *     responses:
 *       200:
 *         description: Product added to wishlist successfully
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
 *                   example: Product added to wishlist successfully
 *                 data:
 *                   $ref: '#/components/schemas/Wishlist'
 *       400:
 *         description: Missing field, quantity below 1, or weight not available for this product
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Product not found
 *       500:
 *         description: Internal server error
 */
// Add product to wishlist
Whichlistroute.post("/wishlist/add", Authmiddleware, createwhichlist);

/**
 * @swagger
 * /api/auth/v3/wishlist/remove:
 *   delete:
 *     summary: Decrease Wishlist Item Quantity
 *     description: Decrease the quantity of a wishlist item by 1. When the quantity is 1 the item is removed completely.
 *     tags:
 *       - Wishlist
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
 *         description: Quantity decreased or product removed from wishlist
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
 *                   example: Quantity decreased by 1
 *                 data:
 *                   $ref: '#/components/schemas/Wishlist'
 *       400:
 *         description: productId or weight missing
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Product is not available in wishlist
 *       500:
 *         description: Internal server error
 */
// remove whachlist
Whichlistroute.delete("/wishlist/remove", Authmiddleware, removewhichlist);

/**
 * @swagger
 * /api/auth/v3/wishlist/list:
 *   get:
 *     summary: Get Wishlist Items
 *     description: Get the logged-in user's wishlist items with pagination.
 *     tags:
 *       - Wishlist
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           default: 1
 *           minimum: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           default: 10
 *           minimum: 1
 *           maximum: 50
 *         description: Items per page (maximum 50)
 *     responses:
 *       200:
 *         description: Wishlist fetched (data is an empty array when the wishlist is empty)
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
 *                   example: Wishlist found
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/WishlistItem'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     page:
 *                       type: integer
 *                       example: 1
 *                     limit:
 *                       type: integer
 *                       example: 10
 *                     totalItems:
 *                       type: integer
 *                       example: 3
 *                     totalPages:
 *                       type: integer
 *                       example: 1
 *                     hasNextPage:
 *                       type: boolean
 *                       example: false
 *                     hasPrevPage:
 *                       type: boolean
 *                       example: false
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
// bet all items from which list
Whichlistroute.get("/wishlist/list", Authmiddleware, getallitems);

/**
 * @swagger
 * /api/auth/v3/wishlist/delete:
 *   delete:
 *     summary: Delete Item from Wishlist
 *     description: Remove a product from the wishlist completely, whatever its quantity.
 *     tags:
 *       - Wishlist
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
 *         description: Product removed from wishlist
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
 *                   example: product removed from wishlist
 *                 data:
 *                   $ref: '#/components/schemas/Wishlist'
 *       400:
 *         description: productId or weight missing
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Product not found in wishlist
 *       500:
 *         description: Internal server error
 */
// delete itsm from wishlist
Whichlistroute.delete("/wishlist/delete", Authmiddleware, clearfromwishlist);

export default Whichlistroute;