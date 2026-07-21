import { Request, Response } from "express";
import asyncHandler from "../../utils/AsyncHandler";
import AppError from "../../utils/AppErr";
import sendResponse from "../../utils/AppRes";
import { Coupon } from "../../models/coupon.model";

export const createCoupon = asyncHandler(async (req: Request, res: Response) => {
    const { code, discountType, discountValue, expiresAt, minOrderAmount, usageLimit } = req.body;

    if (!code || !discountType || discountValue === undefined) {
        throw new AppError("code, discountType and discountValue are required", 400);
    }
    if (!["percentage", "flat"].includes(discountType)) {
        throw new AppError("discountType must be 'percentage' or 'flat'", 400);
    }
    if (discountType === "percentage" && (discountValue < 0 || discountValue > 100)) {
        throw new AppError("percentage discount must be between 0 and 100", 400);
    }

    const existing = await Coupon.findOne({ code: code.toUpperCase() });
    if (existing) throw new AppError("A coupon with this code already exists", 409);

    const coupon = await Coupon.create({
        code: code.toUpperCase(),
        discountType,
        discountValue,
        expiresAt: expiresAt || undefined,
        minOrderAmount: minOrderAmount || 0,
        usageLimit: usageLimit || undefined,
    });

    sendResponse(res, 201, "coupon created", coupon);
});

export const listCoupons = asyncHandler(async (req: Request, res: Response) => {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    sendResponse(res, 200, "success", coupons);
});

export const toggleCoupon = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const coupon = await Coupon.findById(id);
    if (!coupon) throw new AppError("Coupon not found", 404);
    coupon.isActive = !coupon.isActive;
    await coupon.save();
    sendResponse(res, 200, "coupon updated", coupon);
});

export const deleteCoupon = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const coupon = await Coupon.findByIdAndDelete(id);
    if (!coupon) throw new AppError("Coupon not found", 404);
    sendResponse(res, 200, "coupon deleted", coupon);
});