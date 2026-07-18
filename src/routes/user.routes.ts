import { Router } from "express";
import { mailController } from "../controller/user/mail.controller";
import validateBody from "../middleware/zod.middleware";
import { commentSchema, form1Schema, form2Schema } from "../types/validation";
import { storage } from "../utils/Multer";
import { createOrderController } from "../controller/user/create_order.controller";
import { commentController, likeController } from "../controller/user/comment.controller";
import { getAllPosts } from "../controller/user/viewpost.controller";
import { verifyUser } from "../middleware/auth.middleware"; // add if needed below

export const userRoutes = Router()

// Public
userRoutes.route("/submit-form").post(validateBody(form1Schema), mailController)

userRoutes.route("/orders").post(
    storage.array('photos', 3),
    validateBody(form2Schema),
    createOrderController
)

userRoutes.route("/all-post").get(getAllPosts)

// Requires login (adjust if you want these public too)
userRoutes.route("/comments").post(verifyUser, validateBody(commentSchema), commentController)
userRoutes.route("/likes").post(verifyUser, likeController)