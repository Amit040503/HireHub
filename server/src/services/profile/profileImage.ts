
import multer from "multer";
import fs from "node:fs";
import path from "node:path";

const uploadDirectory = path.join(
  process.cwd(),
  "uploads",
  "profile-images"
);

// Create directory if it doesn't exist
if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}

// Storage configuration
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDirectory);
  },

  filename: (_req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}${path.extname(file.originalname).toLowerCase()}`;

    cb(null, uniqueName);
  },
});

// Image validation
const fileFilter: multer.Options["fileFilter"] = (
  _req,
  file,
  cb
) => {
  const allowedTypes: Record<string, string[]> = {
    "image/jpeg": [".jpg", ".jpeg"],
    "image/png": [".png"],
    "image/webp": [".webp"],
  };

  const extension = path.extname(file.originalname).toLowerCase();

  const validExtensions = allowedTypes[file.mimetype];

  if (validExtensions?.includes(extension)) {
    cb(null, true);
  } else {
    cb(
      new Error("Only JPG, JPEG and WEBP images are allowed.")
    );
  }
};

// Multer configuration
const uploadProfileImage = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024,
    files: 1,
  },
});

export default uploadProfileImage;
