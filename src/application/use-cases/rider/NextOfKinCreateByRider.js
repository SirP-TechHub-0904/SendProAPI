const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const nextOfKinCreateByRider = async (userId, data) => {
  const rider = await getRiderByUserId(userId);

  return await prisma.nextOfKin.upsert({
    where: { riderId: rider.id },
    update: data,
    create: {
      riderId: rider.id,
      ...data,
    },
  });
};

module.exports = nextOfKinCreateByRider;