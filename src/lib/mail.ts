import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Use a Google App Password
  },
});

export async function sendResetEmail(email: string, token: string) {
  const resetLink = `${process.env.NEXTAUTH_URL}/reset-password?token=${token}`;

  await transporter.sendMail({
    from: `"Ethereal Support" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Reset your password - Ethereal Intelligence",
    html: `
      <div style="font-family: sans-serif; padding: 20px; background-color: #f4f4f4;">
        <div style="max-width: 600px; margin: auto; background: white; padding: 40px; border-radius: 8px;">
          <h2 style="color: #a3a6ff;">Ethereal Intelligence</h2>
          <p>Hello,</p>
          <p>You requested a password reset. Click the button below to set a new password:</p>
          <a href="${resetLink}" style="display: inline-block; padding: 12px 24px; background-color: #a3a6ff; color: white; text-decoration: none; border-radius: 4px; font-weight: bold;">Reset Password</a>
          <p style="margin-top: 20px; color: #666; font-size: 14px;">If you didn't request this, you can safely ignore this email.</p>
          <p>This link will expire in 1 hour.</p>
        </div>
      </div>
    `,
  });
}
