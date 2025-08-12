"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProduct = exports.updateProduct = exports.getOneProduct = exports.addProduct = exports.bestSellingProducts = exports.getAllProducts = void 0;
const product_model_1 = __importDefault(require("../model/product.model"));
product_model_1.default.sync({ force: false });
const getAllProducts = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const products = yield product_model_1.default.findAll();
        res.status(200).json(products);
    }
    catch (error) {
        console.error('Database error:', error);
        next(error);
    }
});
exports.getAllProducts = getAllProducts;
const bestSellingProducts = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const bestSellingProducts = yield product_model_1.default.findAll({ order: [['sales', 'DESC']], limit: 5 });
        res.status(200).json({ bestSellingProducts });
    }
    catch (error) {
        next(error);
    }
});
exports.bestSellingProducts = bestSellingProducts;
const addProduct = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, description, price, sales, category, image } = req.body;
        yield product_model_1.default.create({ name, description, price, sales, category, image });
        res.status(201).json({
            message: "Added product"
        });
    }
    catch (error) {
        next(error);
    }
});
exports.addProduct = addProduct;
const getOneProduct = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const product = yield product_model_1.default.findByPk(+req.params.id);
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }
        res.status(200).json(product);
    }
    catch (error) {
        next(error);
    }
});
exports.getOneProduct = getOneProduct;
const updateProduct = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, description, price, sales, category, image } = req.body;
        const product = yield product_model_1.default.findByPk(+req.params.id);
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }
        product.update({ name, description, price, sales, category, image });
        res.status(200).json(product);
    }
    catch (error) {
        next(error);
    }
});
exports.updateProduct = updateProduct;
const deleteProduct = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const product = yield product_model_1.default.findByPk(+req.params.id);
        if (!product) {
            return res.status(404).json("Product not found");
        }
        yield product.destroy();
        res.status(200).json({
            message: "Deleted product"
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteProduct = deleteProduct;
