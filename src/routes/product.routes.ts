import { Router } from "express";
import { getProductsByCategory } from "../controller/admin/products.controller";

export const productsRoutes = Router();

productsRoutes
    .route("/:category")
    .get(getProductsByCategory);

productsRoutes
    .route("/")
    .get(getProductsByCategory);