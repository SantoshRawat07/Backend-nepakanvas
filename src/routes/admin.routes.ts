import { Router } from "express";
import { listOrdersController } from "../controller/admin/listOrders.controller";
import { ordermailController } from "../controller/admin/order.mail.controller";
import { postController } from "../controller/admin/post.controller";
import { storage } from "../utils/Multer";
import validateBody from "../middleware/zod.middleware";
import { postSchema, productSchema } from "../types/validation";
import {createTeam, getAllTeamMembers, getSingleTeamMember, updateTeamMember, deleteTeamMember,
} from "../controller/admin/team.controller";
import { deleteOrder, deleteOrdersByIds, deleteAllOrders } from "../controller/admin/listOrders.controller";
import { savePaymentSettings } from "../controller/admin/payment.controller";
import {
    getProductsByCategory,
    postProduct,
    updateProduct,
    deleteProduct,
} from "../controller/admin/products.controller";
import { meController } from "../controller/auth/me.controller";
import {listCheckoutOrders,
    setCheckoutOrderStatus,
    confirmCheckoutPayment,
    markInvalidPayment,
    markPaymentNotReceived, 
    setDeliveryStatus,
    deleteAllCheckoutOrders,
    deleteCheckoutOrdersByIds,
    deleteCheckoutOrder,} from "../controller/admin/order.controller"
import { createCoupon, listCoupons, toggleCoupon, deleteCoupon } from "../controller/admin/coupon.controller"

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
adminRoutes
  .route("/teams")
  .get(getAllTeamMembers)
  .post(storage.single("profileImage"), createTeam);

adminRoutes
  .route("/teams/:id")
  .get(getSingleTeamMember)
  .put(storage.single("profileImage"), updateTeamMember)
  .delete(deleteTeamMember);

adminRoutes.route("/coupons").get(listCoupons).post(createCoupon);
adminRoutes.route("/coupons/:id/toggle").patch(toggleCoupon);
adminRoutes.route("/coupons/:id").delete(deleteCoupon);

adminRoutes.route("/checkout-orders")
    .get(listCheckoutOrders);
adminRoutes.route("/checkout-orders/:id/status")
    .patch(setCheckoutOrderStatus);
adminRoutes.route("/checkout-orders/:id/confirm-payment")
    .patch(confirmCheckoutPayment);
adminRoutes.route("/checkout-orders/:id")
   .delete(deleteCheckoutOrder);
adminRoutes.route("/checkout-orders/:id/invalid-payment")
   .patch(markInvalidPayment);
adminRoutes.route("/checkout-orders/:id/payment-not-received")
   .patch(markPaymentNotReceived);
adminRoutes.route("/checkout-orders/:id/delivery-status")
.patch(setDeliveryStatus);
adminRoutes.route("/checkout-orders/all").delete(deleteAllCheckoutOrders);
adminRoutes.route("/checkout-orders").get(listCheckoutOrders).delete(deleteCheckoutOrdersByIds);
adminRoutes.route("/checkout-orders/:id").delete(deleteCheckoutOrder);
adminRoutes.route("/payment-settings").put(storage.single("qrCode"), savePaymentSettings);