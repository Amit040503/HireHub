
import { Router } from "express";
import rateLimit from "express-rate-limit";
import {
  loginUser,
  registerUser,
  forgotPassword,
  resetPassword,
} from "../controllers/auth.controllers.js";

const router = Router();

// Allow up to 5 unsuccessful login requests per IP in 15 minutes.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: {
    success: false,
    message: "Too many login attempts. Please try again after 15 minutes.",
  },
});

router.post("/register", registerUser);
router.post("/login", loginLimiter, loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

export default router;
