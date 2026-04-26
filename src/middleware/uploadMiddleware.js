import multer from "multer";

// storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "_" + file.originalname);
  }
});

const fileFilter = (req, file, cb) => {
 if (
  file.mimetype === "application/pdf" ||
  file.mimetype.startsWith("image/")
) {
    cb(null, true);
  } else {
   cb(new Error("Only PDF or Image files allowed"), false);
  }
};

// FINAL export
export const uplode = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});