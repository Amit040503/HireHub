import type { Response } from "express";
import type { AuthRequest } from "../middleware/auth.middleware.js";
import User from "../models/user.model.js";

export const getMyProfile = async (
    req: AuthRequest,
    res: Response,

): Promise<void> => {
    try {
        const user = await User.findById(req.user?.userId);
        if (!user) {
            res.status(404).json({
                success: false,
                message: "User not found",


            });
            return;
        }

        res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role,
                isVerified: user.isVerified,
            },
        });

    }
    catch (error) {
        console.error("Profile error:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });

    }
}