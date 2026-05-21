const prisma = require("../../../infrastructure/database/prismaClient");
const { hashPassword } = require("../../../shared/helpers/passwordHelper");
const { generateToken } = require("../../../shared/helpers/jwtHelper");

const registerUser = async ({ fullName, email, phoneNumber, password }) => {
  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [{ email }, { phoneNumber }],
    },
  });

  if (existingUser) {
    throw new Error("Email or phone number already exists");
  }

  const defaultRole = await prisma.role.findUnique({
    where: { name: "User" },
  });

  if (!defaultRole) {
    throw new Error("Default user role not found. Please seed roles first.");
  }

  const passwordHash = await hashPassword(password);

  const user = await prisma.user.create({
    data: {
      fullName,
      email,
      phoneNumber,
      passwordHash,
      roleId: defaultRole.id,
    },
    include: {
      role: true,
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
    },
  };
};

module.exports = registerUser;