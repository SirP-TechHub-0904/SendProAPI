const prisma = require("../../../infrastructure/database/prismaClient");

const getRiderByUserId = async (userId) => {
  const rider = await prisma.riderApplicant.findUnique({
    where: { userId },
  });

  if (!rider) {
    throw new Error("Rider application not found");
  }

  return rider;
};

module.exports = getRiderByUserId;