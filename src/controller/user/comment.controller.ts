import { postModel } from "../../models/post.model";
import AppError, { UnauthorizedError } from "../../utils/AppErr";
import sendResponse from "../../utils/AppRes";
import asyncHandler from "../../utils/AsyncHandler";

export const commentController = asyncHandler(async (req, res) => {
    const { postId, text } = req.body
    const userID = req.user._id
    if (!userID) throw new UnauthorizedError("not login")

    const commentpost = await postModel.findByIdAndUpdate(
        postId,
        {
            comments: { user: userID, text }
        }, { new: true })
    return sendResponse(res, 200, "comment success", commentpost )
})