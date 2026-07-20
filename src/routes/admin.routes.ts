import { Router } from "express";
import { listOrdersController } from "../controller/admin/listOrders.controller";
import { ordermailController } from "../controller/admin/order.mail.controller";
import { postController } from "../controller/admin/post.controller";
import { storage } from "../utils/Multer";
import validateBody from "../middleware/zod.middleware";
import { postSchema, productSchema } from "../types/validation";
import { deleteOrder, deleteOrdersByIds, deleteAllOrders } from "../controller/admin/listOrders.controller";
import {
    getProductsByCategory,
    postProduct,
    updateProduct,
    deleteProduct,
} from "../controller/admin/products.controller";
import { meController } from "../controller/auth/me.controller";

export const adminRoutes = Router()

adminRoutes
    .route("/me")
    .get(meController)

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

adminRoutes
    .route("/products")
    .post(
        storage.single("photo"),
        validateBody(productSchema),
        postProduct
    )
adminRoutes
    .route("/products/:id")
    .put(
        storage.single("photo"),
        updateProduct
    )
    .delete(deleteProduct)
adminRoutes
    .route("/orders/all")
    .delete(deleteAllOrders)

adminRoutes
    .route("/orders")
    .get(listOrdersController)
    .delete(deleteOrdersByIds)

adminRoutes
    .route("/orders/:id")
    .delete(deleteOrder)