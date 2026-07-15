import express from "express"
import cors from "cors"
import { authRoutes } from "./src/routes/auth.routes"
import { userRoutes } from "./src/routes/user.routes"
import { adminRoutes } from "./src/routes/admin.routes"
import {verifyRole, verifyUser } from "./src/middleware/auth.middleware"
import { Roles } from "./src/types/types"
import cookieParser from "cookie-parser"


const app = express()

app.use(cors({ origin: "", credentials: true }))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cookieParser())


app.use("/api/auth",authRoutes)
app.use("/api/user",verifyUser,verifyRole(Roles.Admin , Roles.User), userRoutes)
app.use("/api/admin",verifyUser, verifyRole(Roles.Admin), adminRoutes)

export default app