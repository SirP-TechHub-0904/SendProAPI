const prisma = require("../../../infrastructure/database/prismaClient");

const getMyNotifications = async (userId) => {
  return await prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
};

module.exports = getMyNotifications;
