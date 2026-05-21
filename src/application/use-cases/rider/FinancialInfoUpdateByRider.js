const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const financialInfoUpdateByRider = async (userId, data) => {
  const rider = await getRiderByUserId(userId);

  const record = await prisma.financialInformation.findUnique({
    where: { riderId: rider.id },
  });

  if (!record) throw new Error("Financial information not found");

  return await prisma.financialInformation.update({
    where: { riderId: rider.id },
    data,
  });
};

module.exports = financialInfoUpdateByRider;