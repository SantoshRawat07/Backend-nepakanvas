import { orderModel } from "../../models/orders.model";
import sendResponse from "../../utils/AppRes";
import asyncHandler from "../../utils/AsyncHandler";
import { ordermailController } from "../admin/order.mail.contreoller";

export const createOrderController = asyncHandler(async (req,res) => {
    const userdata = req.body
    const userpic = req.files
    const newOrders = await orderModel.create(userdata)
    ordermailController(userdata)

    
    return sendResponse(res , 200 , "success" , {userdata , userpic})
})