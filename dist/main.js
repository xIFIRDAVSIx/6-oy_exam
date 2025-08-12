"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const product_routes_1 = __importDefault(require("./router/product.routes"));
const wishlist_routes_1 = __importDefault(require("./router/wishlist.routes"));
const cart_routes_1 = __importDefault(require("./router/cart.routes"));
dotenv_1.default.config();
const PORT = process.env.PORT || 3000;
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
/// ROUTER
app.use(product_routes_1.default);
app.use(wishlist_routes_1.default);
app.use(cart_routes_1.default);
app.listen(PORT, () => {
    console.log(`Server is running at: ${PORT}`);
});
