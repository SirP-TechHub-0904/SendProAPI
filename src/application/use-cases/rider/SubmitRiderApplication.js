const prisma = require("../../../infrastructure/database/prismaClient");

const submitRiderApplication = async (userId) => {
  const rider = await prisma.riderApplicant.findUnique({
    where: { userId },
  });

  if (!rider) {
    throw new Error("Rider application not found");
  }

  if (rider.status !== "DRAFT") {
    throw new Error("Only draft applications can be submitted");
  }

  const updated = await prisma.riderApplicant.update({
    where: { userId },
    data: {
      status: "PENDING_REVIEW",
    },
  });

  await prisma.applicationStatusHistory.create({
    data: {
      riderId: rider.id,
      status: "PENDING_REVIEW",
      note: "Application submitted for review",
      changedBy: userId,
    },
  });

  return updated;
};

module.exports = submitRiderApplication;