
import type { Response, NextFunction } from "express";
import type { AuthRequest } from "./auth.middleware.js";
import type { UserRole } from "../models/user.model.js";

export const authorize = (...allowedRoles: UserRole[]) => {
  return (
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): void => {

    // 1. Check authentication
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    // 2. Check user role
    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        message: "You do not have permission to access this resource",
      });
      return;
    }

    // 3. Allow access
    next();
  };
};
