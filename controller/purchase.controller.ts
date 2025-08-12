import { Request, Response, NextFunction } from "express";
import { Purchase } from "../model/purchase.model";
import { BaseError } from "../error/baseError";
import { Product } from "../model/product.model";
import { where } from "sequelize";


export const addPurchase = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { productId, quantity } = req.body;

        const product = await Product.findByPk(productId);

        if (!product) {
            throw BaseError.NotFound("Product not found");
        }

        if (product.quantity < quantity) {
            throw BaseError.BadRequest(400, "Insufficient quantity");
        }

        const purchase = await Purchase.create({ productId, quantity });

        product.quantity -= quantity;
        product.sales += quantity;
        await product.save();

        res.status(201).json(purchase);
    } catch (error: any) {
        next(error);
    }
};


export const getAllPurchases = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const purchases = await Purchase.findAll();
        res.json(purchases);
    } catch (error: any) {
        next(error);
    }
};


export const getOnePurchase = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params
        const purchase = await Purchase.findByPk(id);

        if (!purchase) {
            throw BaseError.NotFound("Purchase not found");
        }

        res.json(purchase);
    } catch (error: any) {
        next(error);
    }
};


export const returnPurchase = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;

        const purchase = await Purchase.findByPk(id);
        if (!purchase) {
            throw BaseError.NotFound("Purchase not found");
        }

        if (purchase.isReturned) {
            throw BaseError.BadRequest(400, "Purchase already returned");
        }

        await purchase.update({ isReturned: true, returnDate: new Date() });

        res.json({ message: "Purchase refunded", purchase });
    } catch (error: any) {
        next(error);
    }
};


export const getAllReturnedPurchases = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const returnedPurchases = await Purchase.findAll({ where: { isReturned: true } });
        res.status(200).json({message: returnedPurchases});
    } catch (error: any) {
        next(error);
    }
};