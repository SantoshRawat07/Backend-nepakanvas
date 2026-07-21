import { Request, Response } from "express";
import asyncHandler from "../../utils/AsyncHandler";
import AppError from "../../utils/AppErr";
import sendResponse from "../../utils/AppRes";
import { CheckoutOrder } from "../../models/checkoutorder.model";
import { Coupon } from "../../models/coupon.model";
import { uploadSingalCloudinary } from "../../utils/Multer";
import { computeDiscount } from "../user/coupon.controller";

export const createCheckoutOrder = asyncHandler(async (req: Request, res: Response) => {
    const { fullName, phone, email, address, notes, items, couponCode } = req.body;

    if (!fullName || !phone || !email || !address) {
        throw new AppError("fullName, phone, email and address are required", 400);
    }

    const parsedItems = typeof items === "string" ? JSON.parse(items) : items;
    if (!Array.isArray(parsedItems) || parsedItems.length === 0) {
        throw new AppError("At least one item is required", 400);
    }

    const subtotal = parsedItems.reduce((sum: number, it: any) => sum + it.price * (it.qty || 1), 0);

    let discountAmount = 0;
    let totalAmount = subtotal;
    let appliedCoupon: string | undefined;

    if (couponCode) {
        const result = await computeDiscount(couponCode, subtotal); // throws AppError if invalid — order creation fails cleanly
        discountAmount = result.discountAmount;
        totalAmount = result.totalAmount;
        appliedCoupon = result.coupon.code;

        result.coupon.usedCount += 1;
        await result.coupon.save();
    }

    let paymentImage: { public_id: string; url: string } | undefined;
    if (req.file) {
        const cloud = await uploadSingalCloudinary(req.file, "payments");
        paymentImage = { public_id: cloud.public_id, url: cloud.secure_url };
    }
const order = await CheckoutOrder.create({
    fullName,
    phone,
    email,
    address,
    notes,
    items: parsedItems,
    subtotal,
    ...(appliedCoupon ? { couponCode: appliedCoupon } : {}),
    discountAmount,
    totalAmount,
    ...(paymentImage ? { paymentImage } : {}),
});
    sendResponse(res, 201, "order placed", order);
});

export const listCheckoutOrders = asyncHandler(async (req: Request, res: Response) => {
    const orders = await CheckoutOrder.find().sort({ createdAt: -1 });
    sendResponse(res, 200, "success", orders);
});

export const setCheckoutOrderStatus = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { status } = req.body;
    if (!["new", "in-progress", "completed"].includes(status)) throw new AppError("Invalid status", 400);
    const order = await CheckoutOrder.findByIdAndUpdate(id, { status }, { new: true });
    if (!order) throw new AppError("Order not found", 404);
    sendResponse(res, 200, "status updated", order);
});

export const confirmCheckoutPayment = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const order = await CheckoutOrder.findByIdAndUpdate(id, { paymentConfirmed: true }, { new: true });
    if (!order) throw new AppError("Order not found", 404);
    sendResponse(res, 200, "payment confirmed", order);
});

export const markInvalidPayment = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const order = await CheckoutOrder.findByIdAndUpdate(
        id,
        { invalidPayment: true, paymentConfirmed: false, paymentNotReceived: false },
        { new: true }
    );
    if (!order) throw new AppError("Order not found", 404);
    sendResponse(res, 200, "marked as invalid payment", order);
});

export const markPaymentNotReceived = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const order = await CheckoutOrder.findByIdAndUpdate(
        id,
        { paymentNotReceived: true, paymentConfirmed: false, invalidPayment: false },
        { new: true }
    );
    if (!order) throw new AppError("Order not found", 404);
    sendResponse(res, 200, "marked as payment not received", order);
});

export const setDeliveryStatus = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { deliveryStatus } = req.body;
    const valid = ["pending", "packed", "delivered", "ordercancelled"];
    if (!valid.includes(deliveryStatus)) throw new AppError("Invalid delivery status", 400);

    const order = await CheckoutOrder.findByIdAndUpdate(id, { deliveryStatus }, { new: true });
    if (!order) throw new AppError("Order not found", 404);
    sendResponse(res, 200, "delivery status updated", order);
});

export const deleteCheckoutOrder = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const order = await CheckoutOrder.findByIdAndDelete(id);
    if (!order) throw new AppError("Order not found", 404);
    sendResponse(res, 200, "order deleted", order);
});
export const deleteCheckoutOrdersByIds = asyncHandler(async (req: Request, res: Response) => {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
        throw new AppError("Provide a non-empty array of order ids", 400);
    }
    const result = await CheckoutOrder.deleteMany({ _id: { $in: ids } });
    sendResponse(res, 200, "orders deleted", result);
});

export const deleteAllCheckoutOrders = asyncHandler(async (req: Request, res: Response) => {
    const result = await CheckoutOrder.deleteMany({});
    sendResponse(res, 200, "all orders deleted", result);
});