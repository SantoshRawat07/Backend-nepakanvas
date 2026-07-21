import { Router } from "express";
import { storage } from "../utils/Multer";
import { createCheckoutOrder } from "../controller/admin/order.controller";
import { validateCoupon } from "../controller/user/coupon.controller"

export const checkoutRoutes = Router();

checkoutRoutes.route("/order").post(storage.single("paymentImage"), createCheckoutOrder);
checkoutRoutes.route("/coupon/validate").post(validateCoupon);