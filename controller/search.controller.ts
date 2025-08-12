import { Request, Response, NextFunction } from 'express';
import { Op } from 'sequelize';
import Product from '../model/product.model';

export const searchProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name } = req.query;

        const product = name ? { name: { [Op.iLike]: `%${name}%` } } : {};

        const products = await Product.findAll({ where: product });

        res.status(200).json(products);
    } catch (error: any) {
        next(error);
    }
};

