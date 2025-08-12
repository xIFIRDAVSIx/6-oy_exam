const { BaseError } = require("../error/baseError");
import { NextFunction, Request, Response } from "express";

export const errorMiddleware = (err: any, req: Request, res:Response, next: NextFunction) => {
    
    if (err instanceof BaseError) {
        return res.status(err.status).json({ message: err.message, errors: err.errors || [] })
    }

    return res.status(500).json({ message: "Internal server error" })
}