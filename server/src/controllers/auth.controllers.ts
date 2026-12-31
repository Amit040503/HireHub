import type { Request, Response } from "express";
import { registerSchema, loginSchema } from "../validators/auth.validator.js";
import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";
import { randomBytes, createHash } from "crypto";
import {
  forgotPasswordSchema,
  resetPasswordSchema,
} from "../validators/auth.validator.js";
import { sendPasswordResetEmail } from "../config/email.js";

export const registerUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // 1 validate request data

    const validation = registerSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Validation faild",
        errors: validation.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),

      });
      return;
    }
    const { fullName, email, password, role } = validation.data;

    //  2 check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(409).json({
        success: false,
        message: "An account with this email already exists"
      });

      return;
    }

    // 3 hash password

    const hashPassword = await bcrypt.hash(password, 12);

    // 4 Create user

    const user = await User.create({
      fullName,
      email,
      password: hashPassword,
      role,
    });

    // 5 send safe response
    res.status(201).json({
      success: true,
      message: "Account created successfully",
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
    console.error("Registration error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}



export const loginUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // 1. Validate request
    const validation = loginSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
      return;
    }

    const { email, password } = validation.data;

    // 2. Find user and explicitly include password
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
      return;
    }

    // 3. Compare passwords
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
      return;
    }

    // 4. Generate JWT
    const token = generateToken({
      userId: user._id.toString(),
      role: user.role,
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      token: token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const forgotPassword = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validation = forgotPasswordSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
      return;
    }

    const { email } = validation.data;

    const user = await User.findOne({ email });

    // Always return the same response whether the account exists or not.
    const successMessage =
      "If an account exists with this email, a password reset link will be sent.";

    if (!user) {
      res.status(200).json({
        success: true,
        message: successMessage,
      });
      return;
    }

    // Generate a secure random token.
    const resetToken = randomBytes(32).toString("hex");

    // Store only its hash in MongoDB.
    const hashedToken = createHash("sha256")
      .update(resetToken)
      .digest("hex");

    user.passwordResetToken = hashedToken;
    user.passwordResetExpires = new Date(Date.now() + 15 * 60 * 1000);

    await user.save();

    const frontendUrl =
      process.env.CLIENT_URL || "http://localhost:5173";

    const resetUrl =
      `${frontendUrl}/reset-password?token=${resetToken}`;

    try {
  await sendPasswordResetEmail(email, resetUrl);
} catch (emailError) {
  console.error("RESET EMAIL FAILED:", emailError);

  user.set("passwordResetToken", undefined);
  user.set("passwordResetExpires", undefined);
  await user.save();

  throw new Error("Password reset email could not be sent");
}

    res.status(200).json({
      success: true,
      message: successMessage,
    });
  } catch (error) {
    console.error("Forgot password error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to process your request. Please try again later.",
    });
  }
};


export const resetPassword = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validation = resetPasswordSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Invalid reset request",
      });
      return;
    }

    const { token, password } = validation.data;

    // Hash the received token to compare with the stored hash.
    const hashedToken = createHash("sha256")
      .update(token)
      .digest("hex");

    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: new Date() },
    }).select("+passwordResetToken +passwordResetExpires +password");

    if (!user) {
      res.status(400).json({
        success: false,
        message: "Reset link is invalid or has expired.",
      });
      return;
    }

    // Hash and update the new password.
    user.password = await bcrypt.hash(password, 12);

    // Make the reset token unusable after successful reset.
    delete user.passwordResetToken;
    delete user.passwordResetExpires;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Password reset successfully. Please log in again.",
    });
  } catch (error) {
    console.error("Reset password error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to reset password. Please try again later.",
    });
  }
};

