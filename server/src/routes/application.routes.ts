
import { Router } from "express";

import {
  applyForJob,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
  downloadApplicationResume,
} from "../controllers/application.controller.js";

import { protect } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";
import uploadResume from "../services/resume/resume.js";

import {
  analyzeApplicationResume,
  analyzeStandaloneResume,
  testGroqAPI,
  testResumeExtraction,
} from "../controllers/resume.controller.js";

import { matchApplicationResume } from "../controllers/jobMatch.controller.js";

const router = Router();

// Standalone AI Resume Analyzer
// IMPORTANT: Keep this before /:jobId
router.post(
  "/analyze-resume",
  protect,
  authorize("job-seeker"),
  uploadResume.single("resume"),
  analyzeStandaloneResume
);


// Job seeker routes
router.post(
  "/:jobId",
  protect,
  authorize("job-seeker"),
  uploadResume.single("resume"),
  applyForJob
);

router.get(
  "/my-applications",
  protect,
  authorize("job-seeker"),
  getMyApplications
);

// Recruiter routes
router.get(
  "/job/:jobId",
  protect,
  authorize("recruiter"),
  getJobApplications
);

router.patch(
  "/:applicationId/status",
  protect,
  authorize("recruiter"),
  updateApplicationStatus
);

// Resume extraction test
router.get(
  "/:applicationId/test-resume-extraction",
  protect,
  authorize("job-seeker"),
  testResumeExtraction
);

// Download applicant resume
router.get(
  "/:applicationId/resume",
  protect,
  authorize("recruiter"),
  downloadApplicationResume
);

// Groq API test
router.get(
  "/test-groq",
  protect,
  authorize("job-seeker"),
  testGroqAPI
);

// Existing application resume analysis
router.post(
  "/:applicationId/analyze-resume",
  protect,
  authorize("job-seeker"),
  analyzeApplicationResume
);

// AI Job Matching
router.post(
  "/:applicationId/match-job",
  protect,
  authorize("job-seeker"),
  matchApplicationResume
);

export default router;
