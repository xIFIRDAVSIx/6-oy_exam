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
exports.deleteCart = exports.updateCart = exports.getOneCart = exports.addCart = exports.getAllCart = void 0;
const cart_model_1 = __importDefault(require("../model/cart.model"));
cart_model_1.default.sync({ force: false });
const getAllCart = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const cart = yield cart_model_1.default.findAll();
        res.status(200).json(cart);
    }
    catch (error) {
        next(error);
    }
});
exports.getAllCart = getAllCart;
const addCart = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { userId, productId, quantity } = req.body;
        yield cart_model_1.default.create({ userId, productId, quantity });
        res.status(201).json("Added cart");
    }
    catch (error) {
        next(error);
    }
});
exports.addCart = addCart;
const getOneCart = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const cart = yield cart_model_1.default.findByPk(+req.params.id);
        if (!cart) {
            return res.status(404).json("Cart not found");
        }
        res.status(200).json(cart);
    }
    catch (error) {
        next(error);
    }
});
exports.getOneCart = getOneCart;
const updateCart = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { userId, productId, quantity } = req.body;
        const cart = yield cart_model_1.default.findByPk(+req.params.id);
        if (!cart) {
            return res.status(404).json("Cart not found");
        }
        yield cart.update({ userId, productId, quantity });
        res.status(200).json(cart);
    }
    catch (error) {
        next(error);
    }
});
exports.updateCart = updateCart;
const deleteCart = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const cart = yield cart_model_1.default.findByPk(+req.params.id);
        if (!cart) {
            return res.status(404).json("Корзина не найдена");
        }
        yield cart.destroy();
        res.status(200).json("Удалено из корзины");
    }
    catch (error) {
        next(error);
    }
});
exports.deleteCart = deleteCart;
