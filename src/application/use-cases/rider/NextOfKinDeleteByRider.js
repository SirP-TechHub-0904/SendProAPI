const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const nextOfKinDeleteByRider = async (userId) => {
  const rider = await getRiderByUserId(userId);

  const record = await prisma.nextOfKin.findUnique({
    where: { riderId: rider.id },
  });

  if (!record) throw new Error("Next of kin not found");

  await prisma.nextOfKin.delete({
    where: { riderId: rider.id },
  });

  return true;
};

module.exports = nextOfKinDeleteByRider;