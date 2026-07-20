import { Request, Response } from "express";
import { orderModel } from "../../models/orders.model";
import sendResponse from "../../utils/AppRes";
import asyncHandler from "../../utils/AsyncHandler";
import AppError from "../../utils/AppErr";

export const listOrdersController = asyncHandler(async (req: Request, res: Response) => {
    const orders = await orderModel.find();
    return sendResponse(res, 200, "success", orders);
});

export const deleteOrder = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const order = await orderModel.findByIdAndDelete(id);
    if (!order) throw new AppError("Order not found", 404);
    sendResponse(res, 200, "order deleted", order);
});

export const deleteOrdersByIds = asyncHandler(async (req: Request, res: Response) => {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
        throw new AppError("Provide a non-empty array of order ids", 400);
    }
    const result = await orderModel.deleteMany({ _id: { $in: ids } });
    sendResponse(res, 200, "orders deleted", result);
});

export const deleteAllOrders = asyncHandler(async (req: Request, res: Response) => {
    const result = await orderModel.deleteMany({});
    sendResponse(res, 200, "all orders deleted", result);
});