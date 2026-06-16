const prisma = require("../../../infrastructure/database/prismaClient");
const { sendPasswordResetOtp } = require("../../../shared/helpers/emailHelper");

const forgotPassword = async ({ email }) => {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    // Return true anyway to prevent email enumeration attacks
    return { message: "If your email is registered, you will receive an OTP shortly." };
  }

  // Generate a 6-digit OTP
  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

  // Set expiry to 15 minutes from now
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

  // Invalidate any existing pending OTPs for password reset
  await prisma.otpVerification.updateMany({
    where: {
      userId: user.id,
      otpType: "PASSWORD_RESET",
      verified: false,
    },
    data: {
      verified: true, // Mark as "used" to invalidate
    },
  });

  // Create new OTP record
  await prisma.otpVerification.create({
    data: {
      userId: user.id,
      otpCode,
      otpType: "PASSWORD_RESET",
      expiresAt,
      verified: false,
    },
  });

  // Send the email
  const emailSent = await sendPasswordResetOtp(user.email, otpCode, user.fullName);

  if (!emailSent) {
    console.error("Failed to send OTP email to", user.email);
    // Depending on requirements, we could throw here, but typically we say success
  }

  return { message: "If your email is registered, you will receive an OTP shortly." };
};

module.exports = forgotPassword;
