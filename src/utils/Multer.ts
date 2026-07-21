import multer from "multer";
import path from "path";
import AppError from "./AppErr";
import fs from "fs";
import { v2 as cloundinary, UploadApiResponse } from "cloudinary";
import { config } from "dotenv";
config()
const upload = multer.diskStorage({
  destination(req, file, callback) {
    if (!fs.existsSync("uploads")) {
      fs.mkdirSync("uploads", { recursive: true });
    }
    callback(null, "uploads/");
  },

  filename(req, file, callback) {
    const ext = path.extname(file.originalname);
    const fileName = `${Date.now()}${ext}`;

    callback(null, fileName);
  },
});

export const storage = multer({
  storage: upload,

  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },

  fileFilter(req, file, callback) {
  if (file.mimetype.startsWith("image/")) {
    callback(null, true);
  } else {
    callback(new AppError("Only image files are allowed"));
  }
},
});

cloundinary.config({
  api_key: process.env.API_KEY!,
  api_secret: process.env.API_SECRET!,
  cloud_name: process.env.CLOUD_NAME!,
});

export const upload_to_Cloudinary = async (
  files: Express.Multer.File[],
  folder: string = "posts"
): Promise<UploadApiResponse[]> => {
  if (!files || files.length === 0) return [];

  try {
    // 1. Map files to upload promises
    const uploadPromises = files.map((file) =>
      cloundinary.uploader.upload(file.path, {
        folder,
        resource_type: "auto",
      })
    );

    // 2. Wait for all uploads to finish
    const results = await Promise.all(uploadPromises);

    // 3. Clean up: Delete the local files now that they are safely on Cloudinary
    files.forEach((file) => {
      if (fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
    });

    return results;
  } catch (error) {
    console.log(error)
    files.forEach((file) => {
      if (fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
    });

    throw new AppError("Cloudinary upload failed", 500 , error);
  }
};

export const uploadSingalCloudinary = async (
  file: Express.Multer.File,
  folder: string = "products"
): Promise<UploadApiResponse> => {
  try {
    const result = await cloundinary.uploader.upload(file.path, {
      folder,
      resource_type: "auto",
    });

    if (fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }

    return result;
  } catch (error) {
    if (fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }

    throw new AppError("Cloudinary upload failed", 500, error);
  }
};



export default cloundinary;