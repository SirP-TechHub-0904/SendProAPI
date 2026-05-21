const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const guarantorCreateByRider = async (userId, data) => {
  const rider = await getRiderByUserId(userId);

  return await prisma.guarantor.create({
    data: {
      riderId: rider.id,
      ...data,
      verificationStatus: "PENDING",
    },
  });
};

module.exports = guarantorCreateByRider;