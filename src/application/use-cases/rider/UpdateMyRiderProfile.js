const prisma = require("../../../infrastructure/database/prismaClient");

const updateMyRiderProfile = async (userId, data) => {
  const rider = await prisma.riderApplicant.findUnique({
    where: { userId },
  });

  if (!rider) {
    throw new Error("Rider application not found");
  }

  return await prisma.riderApplicant.update({
    where: { userId },
    data: {
      ...data,
      dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
    },
  });
};

module.exports = updateMyRiderProfile;