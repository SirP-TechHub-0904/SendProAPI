const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const nextOfKinGetByRider = async (userId) => {
  const rider = await getRiderByUserId(userId);

  return await prisma.nextOfKin.findUnique({
    where: { riderId: rider.id },
  });
};

module.exports = nextOfKinGetByRider;