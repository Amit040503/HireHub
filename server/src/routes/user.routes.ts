
import { Router } from "express";

import { getMyProfile } from "../controllers/user.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";

const router = Router();

router.get("/me", protect, getMyProfile);

router.get(
  "/recruiter-check",
  protect,
  authorize("recruiter"),
  (_req, res) => {
    res.status(200).json({
      success: true,
      message: "Recruiter access granted!",
    });
  }
);

export default router;
