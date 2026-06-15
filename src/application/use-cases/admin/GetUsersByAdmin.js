const prisma = require("../../../infrastructure/database/prismaClient");

const getUsersByAdmin = async () => {
  return await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      fullName: true,
      email: true,
      phoneNumber: true,
      isActive: true,
      emailVerified: true,
      phoneVerified: true,
      createdAt: true,
      lastLoginAt: true,
      roleId: true,
      role: {
        select: {
          name: true,
        },
      },
    },
  });
};

module.exports = getUsersByAdmin;
