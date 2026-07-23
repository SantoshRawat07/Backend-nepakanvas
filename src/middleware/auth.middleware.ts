import { NextFunction, Request, Response } from "express";
import AppError, { UnauthorizedError } from "../utils/AppErr";
import jwt from "jsonwebtoken"
import { userModel } from "../models/user.model";
import { Roles } from "../types/types";


export const verifyUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const userToken = req.cookies?.token

    if (!userToken) {
        req.user = undefined
        return next()
    }

    try {
        const decoded = jwt.verify(userToken, process.env.JWT_SECRET!) as { _id: string }
        const user = await userModel.findById(decoded._id)

        if (!user) {
            req.user = undefined
            return next()
        }

        req.user = user as unknown as Express.User
    } catch (err) {
        req.user = undefined
    }

    next()
}

export const verifyRole = (...roles: Roles[]) => async (
    req: Request,
    res: Response,
    next: NextFunction
) => {

    if (!req.user) {
        throw new UnauthorizedError("Unauthorized...")
    }

    if (!roles.includes(req.user.role)) {
        throw new UnauthorizedError("Unauthorized...")
    }

    next()
}

