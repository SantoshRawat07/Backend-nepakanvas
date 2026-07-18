import { userModel } from "../../models/user.model";
import AppError from "../../utils/AppErr";
import asyncHandler from "../../utils/AsyncHandler";
import sendResponse from "../../utils/AppRes";

export const meController = asyncHandler(async (req, res) => {
  if (!req.user) throw new AppError("Not authenticated", 401);

  const user = await userModel.findById(req.user._id).select("-password");
  if (!user) throw new AppError("User not found", 404);
  return sendResponse(res, 200, "Current user", { user });
});