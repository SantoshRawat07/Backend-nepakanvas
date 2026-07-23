import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import asyncHandler from "../../utils/AsyncHandler";
import AppError from "../../utils/AppErr";
import sendResponse from "../../utils/AppRes";
import { userModel } from "../../models/user.model";

interface DecodedToken {
    _id: string;
}


export const meController = asyncHandler(async (req: Request, res: Response) => {
    const token = req.cookies?.token;

    if (!token) throw new AppError("Not authenticated", 401);

    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as DecodedToken;

    const user = await userModel.findById(decoded._id).select("-password");
    if (!user) throw new AppError("User not found", 404);

    sendResponse(res, 200, "success", {
        user: {
            id: user._id,
            userName: user.userName,
            email: user.email,
            role: user.role,
            avatar:user.avatar,
            isGoogleUser:user.isGoogleUser,
        },
    });
});