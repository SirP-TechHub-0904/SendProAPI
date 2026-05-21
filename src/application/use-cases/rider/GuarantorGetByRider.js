const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const guarantorGetByRider = async (userId) => {
  const rider = await getRiderByUserId(userId);

  return await prisma.guarantor.findMany({
    where: { riderId: rider.id },
    orderBy: { createdAt: "desc" },
  });
};

module.exports = guarantorGetByRider;