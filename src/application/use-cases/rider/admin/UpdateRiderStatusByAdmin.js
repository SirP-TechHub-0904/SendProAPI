const prisma = require("../../../../infrastructure/database/prismaClient");

const updateRiderStatusByAdmin = async (riderId, adminUserId, data) => {
  const rider = await prisma.riderApplicant.findUnique({
    where: { id: riderId },
  });

  if (!rider) {
    throw new Error("Rider application not found");
  }

  const updated = await prisma.$transaction(async (tx) => {
    const updatedRider = await tx.riderApplicant.update({
      where: { id: riderId },
      data: {
        status: data.status,
      },
    });

    await tx.applicationStatusHistory.create({
      data: {
        riderId,
        status: data.status,
        note: data.note,
        changedBy: adminUserId,
      },
    });

    return updatedRider;
  });

  return updated;
};

module.exports = updateRiderStatusByAdmin;