import express from "express";

import { applyJob } from "../controllers/applicationController.js";
import { protect} from "../middleware/authmiddleware.js";
import {uplode} from "../middleware/uploadMiddleware.js"
import { getMyApplications , getApplicantsByJob } from "../controllers/applicationController.js";

const router = express.Router();

router.get("/my", protect, getMyApplications);
router.get("/job/:jobId", protect, getApplicantsByJob);
router.post("/:jobId", protect, uplode.single("resume"), applyJob);

export default router;