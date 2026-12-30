import jwt from "jsonwebtoken";

interface TokenPayload {
  userId: string;
  role: "job-seeker" | "recruiter" | "admin";
}

const generateToken = (payload: TokenPayload): string => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is missing in environment variables");
  }

  return jwt.sign(payload, secret, {
    expiresIn: "1d",
  });
};

export default generateToken;