const prisma = require("../../../infrastructure/database/prismaClient");

const updateRiderStatus = async (riderId, adminUserId, data) => {
  const rider = await prisma.riderApplicant.findUnique({
    where: { id: riderId },
  });

  if (!rider) {
    throw new Error("Rider application not found");
  }

  const updated = await prisma.riderApplicant.update({
    where: { id: riderId },
    data: {
      status: data.status,
    },
  });

  await prisma.applicationStatusHistory.create({
    data: {
      riderId,
      status: data.status,
      note: data.note,
      changedBy: adminUserId,
    },
  });

  return updated;
};

module.exports = updateRiderStatus;