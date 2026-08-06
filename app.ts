import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import session from "express-session"
import passport from "passport"

// routes
import { authRoutes } from "./src/routes/auth.routes"
import { userRoutes } from "./src/routes/user.routes"
import { adminRoutes } from "./src/routes/admin.routes"
import { productsRoutes } from "./src/routes/product.routes"
import { checkoutRoutes } from "./src/routes/checkout.routes"
import { paymentSettingsRoutes } from "./src/routes/payment.routes"
import { teamRoutes } from "./src/routes/team.routes"

// middleware
import { verifyRole, verifyUser } from "./src/middleware/auth.middleware"
import { Roles } from "./src/types/types"

// this import runs the passport Google strategy setup
import "./config/password"

const app = express()

// ─── core middleware ───────────────────────────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:3000", credentials: true }))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cookieParser())

// ─── session + passport (must be after cookieParser, before routes) ────────────
app.use(session({
  secret: process.env.JWT_SECRET!,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 24 * 60 * 60 * 1000  // 1 day
  }
}))
app.use(passport.initialize())
app.use(passport.session())

// ─── routes ───────────────────────────────────────────────────────────────────
app.use("/api/auth", authRoutes)
app.use("/api/teams", teamRoutes) 
app.use("/api/user", userRoutes)
app.use("/api/products", productsRoutes)
app.use("/api/admin", verifyUser, verifyRole(Roles.Admin), adminRoutes)
app.use("/api/checkout", checkoutRoutes)
app.use("/api/payment-settings", paymentSettingsRoutes)

export default app