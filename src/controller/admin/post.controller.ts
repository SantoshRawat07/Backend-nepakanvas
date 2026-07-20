import { UploadApiResponse } from "cloudinary";
import sendResponse from "../../utils/AppRes";
import asyncHandler from "../../utils/AsyncHandler";
import { upload_to_Cloudinary } from "../../utils/Multer";
import { postModel } from "../../models/post.model";
import AppError from "../../utils/AppErr";

export const postController = asyncHandler(async (req, res) => {
    const userfile = req.files as Express.Multer.File[]
    const { title, content } = req.body
    const author = req.user!._id
    if (!author) throw new AppError("no user found")
    let cloud: UploadApiResponse[] = []
    if (userfile) {
        cloud = await upload_to_Cloudinary(userfile)
    }
    const newPost = await postModel.create({
        title,
        content,
        author,
        postPic: cloud.map((item) => ({
            public_id: item.public_id,
            url: item.secure_url
        }))
    })
    return sendResponse(res, 200, "comment success", newPost)
})