import express from "express";
import { uplodeResume } from "../controllers/userControllers.js";
import { protect } from "../middleware/authmiddleware.js";
import { uplode } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post(
  "/resume",
  protect,
  uplode.single("resume"),
  uplodeResume
);

export default router;