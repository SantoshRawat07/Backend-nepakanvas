import { Request, Response } from "express";
import asyncHandler from "../../utils/AsyncHandler";
import { Product } from "../../models/products.model";
import AppError from "../../utils/AppErr";
import sendResponse from "../../utils/AppRes";
import { uploadSingalCloudinary } from "../../utils/Multer";

export const getProductsByCategory = asyncHandler(async (req: Request, res: Response) => {
    const { category } = req.params;

    const filter = category ? { category: category.toString().toLowerCase() } : {};

    const products = await Product.find(filter);

    sendResponse(res, 200, "success", products);
});

export const postProduct = asyncHandler(async (req, res) => {
    const { title, price, category, sizes, description } = req.body;

    const userfile = req.file;
    if (!userfile) throw new AppError("ADD product pic");

    const cloud = await uploadSingalCloudinary(userfile);

    const newproduct = await Product.create({
        title, price, category, sizes, description,
        image: { public_id: cloud.public_id, url: cloud.secure_url }
    });

    sendResponse(res, 201, "product added", newproduct);
});

export const updateProduct = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { title, price, category, sizes, description } = req.body;

    const product = await Product.findById(id);
    if (!product) throw new AppError("Product not found", 404);

    if (title !== undefined) product.title = title;
    if (price !== undefined) product.price = price;
    if (category !== undefined) product.category = category.toLowerCase();
    if (sizes !== undefined) product.sizes = sizes;
    if (description !== undefined) product.description = description;

    if (req.file) {
        const cloud = await uploadSingalCloudinary(req.file);
        product.image = { public_id: cloud.public_id, url: cloud.secure_url };
    }

    await product.save();
    sendResponse(res, 200, "product updated", product);
});

export const deleteProduct = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);
    if (!product) throw new AppError("Product not found", 404);
    sendResponse(res, 200, "product deleted", product);
});