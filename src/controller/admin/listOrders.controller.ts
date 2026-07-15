import { orderModel } from "../../models/orders.model"
import sendResponse from "../../utils/AppRes"
import asyncHandler from "../../utils/AsyncHandler"

export const listOrdersController = asyncHandler(async (req,res) => {
    const orders = await orderModel.find()
    return sendResponse(res , 200 , "success" , {orders})
})   