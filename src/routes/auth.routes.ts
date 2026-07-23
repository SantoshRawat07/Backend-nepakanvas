import { Router } from "express";
import { registerController } from "../controller/auth/register.controller";
import { loginController } from "../controller/auth/login.controller";
import validateBody from "../middleware/zod.middleware";
import { loginSchema, registerSchema } from "../types/validation";
import { meController } from "../controller/auth/me.controller";
import passport from "passport";
import jwt from "jsonwebtoken";
import { Types } from "mongoose";

export const authRoutes = Router();

// ─── existing routes (unchanged) ──────────────────────────────────────────────

authRoutes
  .route("/register")
  .post(validateBody(registerSchema), registerController);

authRoutes
  .route("/me")
  .get(meController);

authRoutes
  .route("/login")
  .post(validateBody(loginSchema), loginController);

authRoutes.route("/logout").get((req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  res.status(200).json({ message: "Logged out" });
});

// ─── Google OAuth routes (new) ─────────────────────────────────────────────────

// Step 1: redirect user to Google login page
authRoutes.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Step 2: Google redirects back here after user approves
authRoutes.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: `${process.env.CLIENT_URL}/login?error=google_failed`,
    session: false,
  }),
  (req, res) => {
    const user = req.user as Express.User;

    // generate JWT token same way your login controller does
    const token = jwt.sign(
      { _id: (user._id as Types.ObjectId).toString() },
      process.env.JWT_SECRET!,
      { expiresIn: "30d" }
    );

    // set cookie same way your login controller does (keeps auth consistent)
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days in ms
    });

    // redirect to frontend dashboard after login
    res.redirect(`${process.env.CLIENT_URL}/auth/success`);
  }
);