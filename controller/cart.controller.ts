import { Request, Response, NextFunction } from "express";
import Cart from "../model/cart.model";
import { BaseError } from "../error/baseError";

Cart.sync({ force: false });

export const getAllCart = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const cart = await Cart.findAll();
    res.status(200).json(cart);
  } catch (error: any) {
    next(error);
  }
};


export const addCart = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId, productId, quantity } = req.body;
    await Cart.create({ userId, productId, quantity });
    res.status(201).json("Added cart");
  } catch (error: any) {
    next(error);
  }
};


export const getOneCart = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const cart = await Cart.findByPk(+req.params.id as number);

    if (!cart) {
      throw BaseError.NotFound("Cart not found");
    }

    res.status(200).json(cart);
  } catch (error: any) {
    next(error);
  }
};


export const updateCart = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId, productId, quantity } = req.body;
    const cart = await Cart.findByPk(+req.params.id as number);

    if (!cart) {
      throw BaseError.NotFound("Cart not found");
    }

    await cart.update({ userId, productId, quantity });

    res.status(200).json(cart);
  } catch (error: any) {
    next(error);
  }
};


export const deleteCart = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const cart = await Cart.findByPk(+req.params.id as number);

    if (!cart) {
      throw BaseError.NotFound("Cart not found");
    }

    await cart.destroy();
    res.status(200).json("Deleted cart");
  } catch (error: any) {
    next(error);
  }
};