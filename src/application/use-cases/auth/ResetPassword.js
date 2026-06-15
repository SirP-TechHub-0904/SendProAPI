const prisma = require("../../../infrastructure/database/prismaClient");
const { hashPassword } = require("../../../shared/helpers/passwordHelper");

const resetPassword = async ({ email, otpCode, newPassword }) => {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error("Invalid or expired OTP");
  }

  // Find the valid OTP record
  const otpRecord = await prisma.otpVerification.findFirst({
    where: {
      userId: user.id,
      otpCode,
      otpType: "PASSWORD_RESET",
      verified: false,
      expiresAt: {
        gt: new Date(), // Has not expired
      },
    },
  });

  if (!otpRecord) {
    throw new Error("Invalid or expired OTP");
  }

  // Hash the new password
  const newPasswordHash = await hashPassword(newPassword);

  // Use a transaction to update the user's password and mark the OTP as verified
  await prisma.$transaction([
    prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: newPasswordHash },
    }),
    prisma.otpVerification.update({
      where: { id: otpRecord.id },
      data: { verified: true },
    }),
  ]);

  return { message: "Password has been successfully reset" };
};

module.exports = resetPassword;
