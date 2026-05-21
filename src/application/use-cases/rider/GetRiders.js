const prisma = require("../../../infrastructure/database/prismaClient");

const getRiders = async () => {
  return await prisma.riderApplicant.findMany({
    where: { isDeleted: false },
    include: {
      user: {
        select: {
          id: true,
          fullName: true,
          email: true,
          phoneNumber: true,
          isActive: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
};

module.exports = getRiders;