
import { Router } from "express";

import {
  createJob,
  getAllJobs,
  getJobById,
  getMyJobs,
  updateJob,
  deleteJob,
  getJobCategories,
} from "../controllers/job.controller.js";

import { protect } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";

const router = Router();

// Public routes
router.get("/", getAllJobs);

// Recruiter-only routes
// Keep this before /:id to prevent "my-jobs" being treated as an ID.
router.get(
  "/my-jobs",
  protect,
  authorize("recruiter"),
  getMyJobs
);

router.post("/", protect, authorize("recruiter"), createJob);
router.put("/:id", protect, authorize("recruiter"), updateJob);
router.delete("/:id", protect, authorize("recruiter"), deleteJob);
// Public job categories
router.get("/categories", getJobCategories);

// Public single-job route
router.get("/:id", getJobById);

export default router;
