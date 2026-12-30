
import { Router } from "express";

import {
  getMyProfile,
  updateMyProfile,
  uploadMyProfilePhoto,
  uploadMyResume,
} from "../controllers/profile.controller.js";

import { protect } from "../middleware/auth.middleware.js";
import uploadProfileImage from "../services/profile/profileImage.js";
import uploadResume from "../services/resume/resume.js";

const router = Router();

// Temporary diagnostic routes
router.get("/test-photo", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "GET diagnostic working",
  });
});

router.post("/test-photo", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "POST diagnostic working",
  });
});

router.post("/resume-test", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Profile resume route is loaded",
  });
});

// Get and update profile
router.get("/me", protect, getMyProfile);
router.put("/me", protect, updateMyProfile);

// Profile photo upload
router.post(
  "/photo",
  protect,
  uploadProfileImage.single("profileImage"),
  uploadMyProfilePhoto
);

// Resume upload
router.post(
  "/resume",
  protect,
  uploadResume.single("resume"),
  uploadMyResume
);

export default router;
