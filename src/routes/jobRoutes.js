import express from "express";
import{createJob,getJobs,updateJob,deleteJob,getMyJobs} from "../controllers/jobControllers.js"
import { getJobById } from "../controllers/jobControllers.js";
import {protect} from "../middleware/authmiddleware.js";
import { isRecruiter } from "../middleware/roleMiddleware.js";

const router = express.Router();


router.post("/", protect, isRecruiter, createJob);
router.put("/:id", protect, isRecruiter, updateJob);
router.delete("/:id", protect, isRecruiter, deleteJob);
router.get("/", getJobs);
router.get("/my", protect, getMyJobs);
router.get("/:id", getJobById);

export default router;