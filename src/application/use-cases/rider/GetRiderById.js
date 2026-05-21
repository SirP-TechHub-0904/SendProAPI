const prisma = require("../../../infrastructure/database/prismaClient");

const getRiderById = async (id) => {
  const rider = await prisma.riderApplicant.findFirst({
    where: {
      id,
      isDeleted: false,
    },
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
  });

  if (!rider) {
    throw new Error("Rider not found");
  }

  return rider;
};

module.exports = getRiderById;