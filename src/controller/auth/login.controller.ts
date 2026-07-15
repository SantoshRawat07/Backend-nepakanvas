import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { userModel } from "../../models/user.model";
import AppError from "../../utils/AppErr";
import asyncHandler from "../../utils/AsyncHandler";
import sendResponse from "../../utils/AppRes";

export const loginController = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user) {
        throw new AppError("Invalid email or password.", 401);
    }

    const matched = await bcrypt.compare(password, user.password);

    if (!matched) {
        throw new AppError("Invalid email or password.", 401);
    }

    const token = jwt.sign(
        { _id: user._id },
        process.env.JWT_SECRET!,
        {
            expiresIn: "7d",
        }
    );

    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000, 
    });

    return sendResponse(res, 200, "Login success", null)
});