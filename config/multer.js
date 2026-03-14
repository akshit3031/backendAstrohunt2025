//for image data uploading, we will use multer to handle multipart/form-data,
//  which is primarily used for uploading files. In this configuration, 
// we will store the uploaded files in memory instead of saving them to disk,
//  which allows us to easily access the file data for further processing 
// (e.g., uploading to a cloud storage service).
import multer from "multer";

const storage = multer.memoryStorage(); // Store files in memory, not disk

const fileFilter = (req, file, cb) => {
  if (!file.originalname.match(/\.(jpg|JPG|jpeg|JPEG|png|PNG|gif|GIF)$/)) {
    req.fileValidationError = "Only image files are allowed!";
    return cb(new Error("Only image files are allowed!"), false);
  }
  cb(null, true);
};

export const upload = multer({
  storage: storage, // Use memory storage
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max-limit
  },
}).single("questionImage"); // Ensure this matches the frontend field name
