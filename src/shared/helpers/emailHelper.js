const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.zoho.com",
  port: parseInt(process.env.SMTP_PORT) || 465,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const sendPasswordResetOtp = async (toEmail, otpCode, fullName) => {
  try {
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background-color: #f97316; padding: 20px; text-align: center;">
          <h2 style="color: white; margin: 0;">Password Reset Verification</h2>
        </div>
        <div style="padding: 30px; background-color: #ffffff; color: #334155;">
          <p style="font-size: 16px;">Hello ${fullName},</p>
          <p style="font-size: 16px;">You recently requested to reset your password for your SendPro account. Please use the following 6-digit OTP code to verify your request.</p>
          
          <div style="margin: 30px 0; text-align: center;">
            <span style="display: inline-block; font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #0f172a; background-color: #f1f5f9; padding: 15px 30px; border-radius: 8px;">
              ${otpCode}
            </span>
          </div>
          
          <p style="font-size: 16px; color: #64748b;">This code will expire in 15 minutes.</p>
          <p style="font-size: 14px; color: #94a3b8; margin-top: 30px;">If you did not request a password reset, please ignore this email or contact support if you have concerns.</p>
        </div>
        <div style="background-color: #f8fafc; padding: 15px; text-align: center; border-top: 1px solid #e2e8f0;">
          <p style="font-size: 12px; color: #94a3b8; margin: 0;">&copy; ${new Date().getFullYear()} SendPro. All rights reserved.</p>
        </div>
      </div>
    `;

    const mailOptions = {
      from: `"SendPro Support" <${process.env.SMTP_USER}>`,
      to: toEmail,
      subject: "SendPro - Password Reset OTP",
      html: htmlContent,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Password reset email sent: %s", info.messageId);
    return true;
  } catch (error) {
    console.error("Error sending password reset email:", error);
    // Don't throw the error so it doesn't crash the request, just return false
    return false;
  }
};

module.exports = {
  sendPasswordResetOtp,
};
