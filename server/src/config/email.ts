
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL || "HireHub <onboarding@resend.dev>";

export const sendPasswordResetEmail = async (
  email: string,
  resetUrl: string
): Promise<void> => {
  const { error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: email,
    subject: "Reset your HireHub password",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto;">
        <h2>Reset your HireHub password</h2>
        <p>We received a request to reset your password.</p>
        <p>Click the button below to choose a new password.</p>

        <a
          href="${resetUrl}"
          style="display:inline-block;padding:12px 20px;background:#D6A85F;color:#101114;text-decoration:none;border-radius:6px;font-weight:bold;"
        >
          Reset Password
        </a>

        <p>This link expires in 15 minutes.</p>
        <p>If you didn't request this, you can ignore this email.</p>
      </div>
    `,
  });

  if (error) {
    console.error("Password reset email error:", error.message);
    throw new Error("Unable to send password reset email");
  }
};
