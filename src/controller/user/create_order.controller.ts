import { UploadApiResponse } from "cloudinary";
import { orderModel } from "../../models/orders.model";
import sendResponse from "../../utils/AppRes";
import asyncHandler from "../../utils/AsyncHandler";
import { upload_to_Cloudinary } from "../../utils/Multer";
import { ordermailController } from "../admin/order.mail.controller";

export const createOrderController = asyncHandler(async (req, res) => {
    const userdata = req.body;
    

    const files = req.files as Express.Multer.File[];
    let cloud:UploadApiResponse[]  = [];

   
    if (files && files.length > 0) {
         cloud = await upload_to_Cloudinary(files, "orders");
    }

    const newOrders = await orderModel.create({
        ...userdata,
        photos: {
            photo: cloud.map((item) => ({
                public_id: item.public_id,
                url: item.secure_url
            }))
        }
    });

    ordermailController(newOrders);
    
    return sendResponse(res, 200, "success", newOrders);
});