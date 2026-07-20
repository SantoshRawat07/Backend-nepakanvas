import { Request, Response } from "express";
import asyncHandler from "../../utils/AsyncHandler";
import { Product } from "../../models/products.model";
import AppError from "../../utils/AppErr";
import sendResponse from "../../utils/AppRes";
import { UploadApiResponse } from "cloudinary";
import { upload_to_Cloudinary, uploadSingalCloudinary } from "../../utils/Multer";


export const getProductsByCategory = asyncHandler(async (req: Request, res: Response) => {
    const { category } = req.params;
    const filter = category ? { category: category.toString().toLowerCase() } : {};
    const products = await Product.find(filter);

    if (!products || products.length === 0) {
        throw new AppError("No products found");
    }

    sendResponse(res, 200, "success", products);
});

export const postProduct = asyncHandler(async (req, res) => {
    const { title, price, category, sizes, description } = req.body

    const userfile = req.file
    if (!userfile) throw new AppError("ADD product pic")

    const cloud = await uploadSingalCloudinary(userfile)

    const newproduct = await Product.create({
        title, price, category, sizes, description,
        image: { public_id: cloud.public_id, url: cloud.secure_url }
    })

    sendResponse(res, 201, "product added", newproduct)
})