
import { Router } from "express";
import { listOrdersController } from "../controller/admin/listOrders.controller";
import { ordermailController } from "../controller/admin/order.mail.controller";
import { postController } from "../controller/admin/post.controller";
import { storage } from "../utils/Multer";
import validateBody from "../middleware/zod.middleware";
import { postSchema } from "../types/validation";


export const adminRoutes = Router()

adminRoutes
    .route("/orders")
    .get(listOrdersController)

adminRoutes
    .route("/sendordermail")
    .post(ordermailController)

adminRoutes
    .route("/postnews")
    .post(
        storage.array("photos", 3),
        validateBody(postSchema),
        postController)