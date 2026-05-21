const prisma = require("../../../infrastructure/database/prismaClient");

const deleteRider = async (id) => {
  const rider = await prisma.riderApplicant.findFirst({
    where: { id, isDeleted: false },
  });

  if (!rider) {
    throw new Error("Rider not found");
  }

  return await prisma.riderApplicant.update({
    where: { id },
    data: {
      isDeleted: true,
      deletedAt: new Date(),
    },
  });
};

module.exports = deleteRider;