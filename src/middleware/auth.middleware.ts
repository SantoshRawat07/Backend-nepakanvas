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

    // no token -> treat as guest, don't block the request
    if (!userToken) {
        req.user = null
        return next()
    }

    try {
        const decoad = jwt.verify(userToken, process.env.JWT_SECRET!) as { _id: string }
        req.user = decoad
    } catch (err) {
        // invalid/expired token -> also treat as guest instead of throwing
        req.user = null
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

    const find_user_role = await userModel.findById(req.user._id)

    if (!find_user_role) {
        throw new AppError("User not found")
    }

    if (find_user_role && !roles.includes(find_user_role?.role)) {
        throw new UnauthorizedError("Unauthorized...")
    }
    next()
}