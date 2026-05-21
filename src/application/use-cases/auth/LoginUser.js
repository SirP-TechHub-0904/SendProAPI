const prisma = require("../../../infrastructure/database/prismaClient");
const { comparePassword } = require("../../../shared/helpers/passwordHelper");
const { generateToken } = require("../../../shared/helpers/jwtHelper");

const loginUser = async ({ email, password }) => {
  const user = await prisma.user.findFirst({
    where: {
        email,
    },
    include: {
      role: true,
      riderApplicant: true,
    },
  });

  if (!user) {
    throw new Error("Invalid login details");
  }

  if (!user.isActive) {
    throw new Error("Account is disabled. Please contact admin.");
  }

  const passwordIsValid = await comparePassword(password, user.passwordHash);

  if (!passwordIsValid) {
    throw new Error("Invalid login details");
  }

  await prisma.user.update({
    where: { id: user.id },
    data: {
      lastLoginAt: new Date(),
    },
  });

  const token = generateToken({
    userId: user.id,
    role: user.role.name,
  });

  return {
    token,
    user: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role.name,
      riderApplicantId: user.riderApplicant?.id,
      lastLoginAt: new Date(),
    },
  };
};

module.exports = loginUser;