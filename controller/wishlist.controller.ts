import { Request, Response, NextFunction } from "express";
import Wishlist from "../model/wishlist.model";
import { BaseError } from "../error/baseError";

Wishlist.sync({ force: false });

export const getAllWishlist = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const wishlist = await Wishlist.findAll();
    res.status(200).json(wishlist);
  } catch (error: any) {
    next(error);
  }
};


export const addWishlist = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId, productId } = req.body;

    await Wishlist.create({ userId, productId });

    res.status(201).json({ message: "Added wishlist" });
  } catch (error: any) {
    next(error);
  }
};


export const getOneWishlist = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const wishlist = await Wishlist.findByPk(+req.params.id as number);

    if (!wishlist) {
      throw BaseError.NotFound("Wishlist not found");
    }

    res.status(200).json(wishlist);
  } catch (error: any) {
    next(error);
  }
};


export const deleteWishlist = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const wishlist = await Wishlist.findByPk(+req.params.id as number);

    if (!wishlist) {
      throw BaseError.NotFound("Wishlist not found");
    }

    await wishlist.destroy();
    
    res.status(200).json({ message: "Deleted wishlist" });
  } catch (error: any) {
    next(error);
  }
};