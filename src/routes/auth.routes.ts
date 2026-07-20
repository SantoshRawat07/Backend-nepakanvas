import { Router } from "express";
import { registerController } from "../controller/auth/register.controller";
import { loginController } from "../controller/auth/login.controller";
import validateBody from "../middleware/zod.middleware";
import { loginSchema, registerSchema } from "../types/validation";
import { meController } from "../controller/auth/me.controller";

export const authRoutes = Router()

authRoutes
    .route("/register")
    .post(
        validateBody(registerSchema),
        registerController
    )

authRoutes
    .route("/me")
    .get(meController)
authRoutes
    .route("/login")
    .post(validateBody(loginSchema),
        loginController
    )

authRoutes.route("/logout").get((req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
    });
    res.status(200).json({ message: "Logged out" });
});