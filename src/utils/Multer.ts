import multer from "multer";
import path from "path";
import AppError from "./AppErr";
import fs from "fs"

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
        const allowedTypes = ["image/jpeg", "image/png"];

        if (allowedTypes.includes(file.mimetype)) {
            callback(null, true);
        } else {
            callback(new AppError("only jpeg and png can be submitted"));
        }
    },
});