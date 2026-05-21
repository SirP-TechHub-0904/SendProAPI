const prisma = require("../../../../infrastructure/database/prismaClient");

const statusHistoryGetByAdmin = async (riderId) => {
  return await prisma.applicationStatusHistory.findMany({
    where: { riderId },
    include: {
      changer: {
        select: {
          id: true,
          fullName: true,
          email: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
};

module.exports = statusHistoryGetByAdmin;