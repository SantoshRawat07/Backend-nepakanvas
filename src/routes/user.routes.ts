import { Router } from "express";
import { mailController } from "../controller/user/mail.controller";
import validateBody from "../middleware/zod.middleware";
import { form1Schema, form2Schema } from "../types/validation";
import { storage } from "../utils/Multer";
import { createOrderController } from "../controller/user/create_order.controller";


export const userRoutes = Router()

userRoutes
    .route("/submit-form")
    .post(
        validateBody(form1Schema),
        mailController
    )
    userRoutes
    .route("/orders")
    .post(
        storage.array('photos', 3),
        validateBody(form2Schema),
        createOrderController
    )