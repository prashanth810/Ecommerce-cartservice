import swaggerJsdoc from "swagger-jsdoc";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const options = {
    definition: {
        openapi: "3.0.0",

        info: {
            title: "Cart Microservice API",
            version: "1.0.0",
            description: "Swagger documentation for the Cart and Wishlist APIs",
        },

        servers: [
            {
                url: "http://localhost:2002",
                description: "Local Development Server",
            },
            // Add your deployed (Render) URL here when you want to test live:
            // { url: "https://your-cart-service.onrender.com", description: "Production Server" },
        ],

        // JWT Authentication
        components: {
            securitySchemes: {
                BearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                    description: "Enter the JWT token you got from the Auth service login API",
                },
            },

            schemas: {
                ApiResponse: {
                    type: "object",
                    properties: {
                        success: { type: "boolean", example: true },
                        message: { type: "string", example: "Operation successful" },
                    },
                },

                CartItem: {
                    type: "object",
                    properties: {
                        _id: { type: "string", example: "665f1c2e8a1b2c3d4e5f1111" },
                        productId: { type: "string", example: "665f1c2e8a1b2c3d4e5f6a7b" },
                        name: { type: "string", example: "Organic Tomatoes" },
                        weight: { type: "string", example: "500g" },
                        original_price: { type: "number", example: 80 },
                        selling_price: { type: "number", example: 65 },
                        quantity: { type: "integer", minimum: 1, example: 2 },
                    },
                },

                Cart: {
                    type: "object",
                    properties: {
                        _id: { type: "string", example: "665f1c2e8a1b2c3d4e5f2222" },
                        userId: { type: "string", example: "665f1c2e8a1b2c3d4e5f0001" },
                        items: {
                            type: "array",
                            items: { $ref: "#/components/schemas/CartItem" },
                        },
                        total_ammount: { type: "number", example: 130 },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },

                WishlistItem: {
                    type: "object",
                    properties: {
                        _id: { type: "string", example: "665f1c2e8a1b2c3d4e5f3333" },
                        productId: { type: "string", example: "665f1c2e8a1b2c3d4e5f6a7b" },
                        weight: { type: "string", example: "500g" },
                        quantity: { type: "integer", example: 1 },
                    },
                },

                Wishlist: {
                    type: "object",
                    properties: {
                        _id: { type: "string", example: "665f1c2e8a1b2c3d4e5f4444" },
                        userId: { type: "string", example: "665f1c2e8a1b2c3d4e5f0001" },
                        items: {
                            type: "array",
                            items: { $ref: "#/components/schemas/WishlistItem" },
                        },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },
            },
        },

        tags: [
            {
                name: "Cart",
                description: "Add, remove, view and clear cart items",
            },
            {
                name: "Wishlist",
                description: "Add, remove, list and clear wishlist items",
            },
        ],
    },

    // Read Swagger comments from route files
    apis: [
        path.join(__dirname, "../routes/*.js").replace(/\\/g, "/"),
    ],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;