import { Request, Response } from "express";
import asyncHandler from "../../utils/AsyncHandler";
import sendResponse from "../../utils/AppRes";
import { PaymentSettings } from "../../models/payments.model";
import { uploadSingalCloudinary } from "../../utils/Multer";

// PUBLIC — anyone checking out needs to read this
export const getPaymentSettings = asyncHandler(async (req: Request, res: Response) => {
    const settings = await PaymentSettings.findOne();
    sendResponse(res, 200, "success", settings ?? null);
});

// ADMIN-ONLY — create or update the single settings document
export const savePaymentSettings = asyncHandler(async (req: Request, res: Response) => {
    const { instructions } = req.body;

    let settings = await PaymentSettings.findOne();
    if (!settings) settings = new PaymentSettings({});

    if (instructions !== undefined) settings.instructions = instructions;

    if (req.file) {
        const cloud = await uploadSingalCloudinary(req.file, "payment-settings");
        settings.qrCode = { public_id: cloud.public_id, url: cloud.secure_url };
    }

    await settings.save();
    sendResponse(res, 200, "payment settings saved", settings);
});