import { userModel } from "../../models/user.model";
import AppError from "../../utils/AppErr";
import asyncHandler from "../../utils/AsyncHandler";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import sendResponse from "../../utils/AppRes";

export const registerController = asyncHandler(async (req, res) => {
    const { email, password, userName } = req.body;

    const user = await userModel.findOne({ email });

    if (user) {
        throw new AppError("user already existed", 400);
    }
    const hashpassword = await bcrypt.hash(password, 10)

    const newUser = await userModel.create({ email, password: hashpassword, userName })

    const token = jwt.sign(
        { _id: newUser._id },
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

    return sendResponse(res, 200, "Register success", null)
})