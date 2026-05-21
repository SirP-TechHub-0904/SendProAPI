const prisma = require("../../../infrastructure/database/prismaClient");

const updateRider = async (id, data) => {
  const rider = await prisma.riderApplicant.findFirst({
    where: { id, isDeleted: false },
  });

  if (!rider) {
    throw new Error("Rider not found");
  }

  return await prisma.riderApplicant.update({
    where: { id },
    data,
  });
};

module.exports = updateRider;