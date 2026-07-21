import { Router } from "express";
import { getPaymentSettings } from "../controller/admin/payment.controller";

export const paymentSettingsRoutes = Router();
paymentSettingsRoutes.route("/").get(getPaymentSettings);