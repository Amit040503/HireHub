
import { Router } from "express";

import {
  getMyProfile,
  updateMyProfile,
  uploadMyProfilePhoto,
  uploadMyResume,

} from "../controllers/profile.controller.js";

import uploadResume from "../services/resume/resume.js";

import { protect } from "../middleware/auth.middleware.js";
import uploadProfileImage from "../services/profile/profileImage.js";

const router = Router();

// Public GET diagnostic
router.get("/test-photo", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "GET diagnostic working",
  });
});

// Public POST diagnostic
router.post("/test-photo", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "POST diagnostic working",
  });
});

// Protected profile routes
router.get("/me", protect, getMyProfile);

router.put("/me", protect, updateMyProfile);

// Profile photo upload
router.post(
  "/photo",
  protect,
  uploadProfileImage.single("profileImage"),
  uploadMyProfilePhoto
);

router.post(
  "/resume",
  protect,
  uploadResume.single("resume"),
  uploadMyResume
);

export default router;
