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
exports.deleteWishlist = exports.updateWishlist = exports.getOneWishlist = exports.addWishlist = exports.getAllWishlist = void 0;
const wishlist_model_1 = __importDefault(require("../model/wishlist.model"));
wishlist_model_1.default.sync({ force: false });
const getAllWishlist = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const wishlist = yield wishlist_model_1.default.findAll();
        res.status(200).json(wishlist);
    }
    catch (error) {
        next(error);
    }
});
exports.getAllWishlist = getAllWishlist;
const addWishlist = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { userId, productId } = req.body;
        yield wishlist_model_1.default.create({ userId, productId });
        res.status(201).json({
            message: "Added wishlist"
        });
    }
    catch (error) {
        next(error);
    }
});
exports.addWishlist = addWishlist;
const getOneWishlist = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const wishlist = yield wishlist_model_1.default.findByPk(+req.params.id);
        if (!wishlist) {
            return res.status(404).json({
                message: "Wishlist not found"
            });
        }
        res.status(200).json(wishlist);
    }
    catch (error) {
        next(error);
    }
});
exports.getOneWishlist = getOneWishlist;
const updateWishlist = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { userId, productId } = req.body;
        const wishlist = yield wishlist_model_1.default.findByPk(+req.params.id);
        if (!wishlist) {
            return res.status(404).json({
                message: "Wishlist not found"
            });
        }
        wishlist.update({ userId, productId });
        res.status(200).json(wishlist);
    }
    catch (error) {
        next(error);
    }
});
exports.updateWishlist = updateWishlist;
const deleteWishlist = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const wishlist = yield wishlist_model_1.default.findByPk(+req.params.id);
        if (!wishlist) {
            return res.status(404).json({
                message: "Wishlist not found"
            });
        }
        yield wishlist.destroy();
        res.status(200).json({
            message: "Deleted wishlist"
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteWishlist = deleteWishlist;
