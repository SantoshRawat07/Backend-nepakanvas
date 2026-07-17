
import { Router } from "express";
import { listOrdersController } from "../controller/admin/listOrders.controller";
import { ordermailController } from "../controller/admin/order.mail.controller";


export const adminRoutes = Router()

adminRoutes
    .route("/orders")
   .get(listOrdersController)

   adminRoutes
   .route("/sendordermail")
   .post(
    
    ordermailController)