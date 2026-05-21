const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const financialInfoGetByRider = async (userId) => {
  const rider = await getRiderByUserId(userId);

  return await prisma.financialInformation.findUnique({
    where: { riderId: rider.id },
  });
};

module.exports = financialInfoGetByRider;