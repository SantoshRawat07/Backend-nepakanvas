import { Request, Response } from "express";
import asyncHandler from "../../utils/AsyncHandler";
import AppError from "../../utils/AppErr";
import sendResponse from "../../utils/AppRes";
import { Coupon } from "../../models/coupon.model";

// Shared helper — used here AND in order creation, so discount math only lives in one place
export async function computeDiscount(code: string, subtotal: number) {
    const coupon = await Coupon.findOne({ code: code.toUpperCase() });

    if (!coupon) throw new AppError("Invalid coupon code", 404);
    if (!coupon.isActive) throw new AppError("This coupon is no longer active", 400);
    if (coupon.expiresAt && coupon.expiresAt.getTime() < Date.now()) {
        throw new AppError("This coupon has expired", 400);
    }
    if (coupon.usageLimit !== undefined && coupon.usedCount >= coupon.usageLimit) {
        throw new AppError("This coupon has reached its usage limit", 400);
    }
    if (subtotal < (coupon.minOrderAmount || 0)) {
        throw new AppError(`Minimum order amount for this coupon is Rs ${coupon.minOrderAmount}`, 400);
    }

    const discountAmount =
        coupon.discountType === "percentage"
            ? Math.round((subtotal * coupon.discountValue) / 100)
            : Math.min(coupon.discountValue, subtotal); // flat discount can't exceed subtotal

    const totalAmount = Math.max(0, subtotal - discountAmount);

    return { coupon, discountAmount, totalAmount };
}

export const validateCoupon = asyncHandler(async (req: Request, res: Response) => {
    const { code, subtotal } = req.body;
    if (!code || subtotal === undefined) throw new AppError("code and subtotal are required", 400);

    const { discountAmount, totalAmount, coupon } = await computeDiscount(code, Number(subtotal));

    sendResponse(res, 200, "coupon applied", {
        code: coupon.code,
        discountType: coupon.discountType,
        discountValue: coupon.discountValue,
        discountAmount,
        totalAmount,
    });
});

export const listActiveCoupons = asyncHandler(async (req: Request, res: Response) => {
    const coupons = await Coupon.find({ isActive: true }).sort({ createdAt: -1 });

    const eligible = coupons.filter((c) => {
        if (c.expiresAt && c.expiresAt.getTime() < Date.now()) return false;
        if (c.usageLimit !== undefined && c.usedCount >= c.usageLimit) return false;
        return true;
    });

    // Only expose what a customer-facing banner needs — not usedCount/usageLimit internals
    const publicShape = eligible.map((c) => ({
        code: c.code,
        discountType: c.discountType,
        discountValue: c.discountValue,
        createdAt: c.createdAt,
    }));

    sendResponse(res, 200, "success", publicShape);
});