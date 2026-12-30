
import multer from "multer";
import fs from "node:fs";
import path from "node:path";

// Resume upload directory
const uploadDirectory = path.join(
  process.cwd(),
  "uploads",
  "resumes"
);

// Create directory if it doesn't exist
if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}

// Configure storage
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

// Allow PDF and DOCX
const fileFilter: multer.Options["fileFilter"] = (
  _req,
  file,
  cb
) => {
  const allowedExtensions = [".pdf", ".docx"];
  const extension = path.extname(file.originalname).toLowerCase();

  if (allowedExtensions.includes(extension)) {
    cb(null, true);
  } else {
    cb(new Error("Only PDF and DOCX files are allowed"));
  }
};

// Configure Multer
const uploadResume = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

export default uploadResume;
