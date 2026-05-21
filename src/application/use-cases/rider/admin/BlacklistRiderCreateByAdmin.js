const prisma = require("../../../../infrastructure/database/prismaClient");

const blacklistRiderCreateByAdmin = async (riderId, adminUserId, data) => {
  const rider = await prisma.riderApplicant.findUnique({
    where: { id: riderId },
  });

  if (!rider) {
    throw new Error("Rider application not found");
  }

  const result = await prisma.$transaction(async (tx) => {
    const blacklist = await tx.blacklistRecord.create({
      data: {
        riderId,
        reason: data.reason,
        blacklistedBy: adminUserId,
      },
    });

    await tx.riderApplicant.update({
      where: { id: riderId },
      data: {
        status: "BLACKLISTED",
      },
    });

    await tx.applicationStatusHistory.create({
      data: {
        riderId,
        status: "BLACKLISTED",
        note: data.reason,
        changedBy: adminUserId,
      },
    });

    return blacklist;
  });

  return result;
};

module.exports = blacklistRiderCreateByAdmin;