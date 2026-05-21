const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const nextOfKinUpdateByRider = async (userId, data) => {
  const rider = await getRiderByUserId(userId);

  const record = await prisma.nextOfKin.findUnique({
    where: { riderId: rider.id },
  });

  if (!record) throw new Error("Next of kin not found");

  return await prisma.nextOfKin.update({
    where: { riderId: rider.id },
    data,
  });
};

module.exports = nextOfKinUpdateByRider;