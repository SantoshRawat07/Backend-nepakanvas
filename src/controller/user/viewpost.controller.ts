import { Types } from "mongoose";
import { postModel } from "../../models/post.model";
import sendResponse from "../../utils/AppRes";
import asyncHandler from "../../utils/AsyncHandler";

export const getAllPosts = asyncHandler(async (req, res) => {
    // 1. Safely grab the logged-in user's ID from the request object
    const currentUserId = req.user?._id ? new Types.ObjectId(req.user._id) : null;

    const allposts = await postModel.aggregate([
        {
            $lookup: {
                from: "users",
                localField: "author",
                foreignField: "_id",
                as: "authorDetails"
            }
        },
        {
            $unwind: {
                path: "$authorDetails",
                preserveNullAndEmptyArrays: true
            }
        },
        {
            $project: {
                _id: 1,
                title: 1,
                content: 1,
                postPic: 1,
                createdAt: 1,
                likesCount: { $size: { $ifNull: ["$likes", []] } },
                commentsCount: { $size: { $ifNull: ["$comments", []] } },
                
                // 2. Add the dynamic isLiked boolean field
                isLiked: {
                    $cond: {
                        if: { $and: [
                            { $ne: [currentUserId, null] }, 
                            { $in: [currentUserId, { $ifNull: ["$likes", []] }] }
                        ]},
                        then: true,
                        else: false
                    }
                },

                author: {
                    username: "$authorDetails.userName"
                },
                comments: 1 
            }
        },
        {
            $sort: { createdAt: -1 }
        }
    ]);

    return sendResponse(res, 200, "Posts fetched successfully", allposts);
});