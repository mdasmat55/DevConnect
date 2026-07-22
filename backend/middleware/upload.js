import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    const folders = {
      avatar: "devconnect/avatars",
      coverImage: "devconnect/covers",
      postImages: "devconnect/posts",
    };

    return {
      folder: folders[file.fieldname] || "devconnect/uploads",
      allowed_formats: ["jpg", "jpeg", "png", "webp"],

      public_id: `${Date.now()}-${file.originalname.split(".")[0]}`,
    };
  }
});

const upload = multer({
  storage,
});

export default upload;
