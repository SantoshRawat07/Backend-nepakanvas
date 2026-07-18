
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
    return sendResponse(res, 200, "comment success", commentpost)
})


export const likeController = asyncHandler(async (req, res) => {
    const { postId } = req.body;
    const userId = req.user._id;

    const post = await postModel.findById(postId);
    if (!post) throw new AppError("Post not found", 404);

    // Fix 1: Safely check if the user ID is in the likes array by comparing strings
    const hasLiked = post.likes.some(id => id.toString() === userId.toString());

    const updatedPost = await postModel.findByIdAndUpdate(
        postId,
        hasLiked
            ? { $pull: { likes: userId } }
            : { $addToSet: { likes: userId } },
        { new: true }
    );

    const payload = {
        post_id: updatedPost?._id,
        // Fix 2: Invert it so the frontend knows the actual current state
        hasLiked: !hasLiked 
    };

    return sendResponse(res, 200,"success",payload );
});