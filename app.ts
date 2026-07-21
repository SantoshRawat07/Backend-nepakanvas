import express from "express"
import cors from "cors"
import { authRoutes } from "./src/routes/auth.routes"
import { userRoutes } from "./src/routes/user.routes"
import { adminRoutes } from "./src/routes/admin.routes"
import {verifyRole, verifyUser } from "./src/middleware/auth.middleware"
import { Roles } from "./src/types/types"
import cookieParser from "cookie-parser"
import { productsRoutes } from "./src/routes/product.routes"
import { checkoutRoutes } from "./src/routes/checkout.routes"
import { paymentSettingsRoutes } from "./src/routes/payment.routes"


const app = express()

app.use(cors({ origin: "http://localhost:3000", credentials: true }))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cookieParser())

app.use("/api/auth",authRoutes)
app.use("/api/user", userRoutes)
app.use("/api/products", productsRoutes)  
app.use("/api/admin",verifyUser, verifyRole(Roles.Admin), adminRoutes)
app.use("/api/checkout", checkoutRoutes)
app.use("/api/payment-settings", paymentSettingsRoutes)
export default app