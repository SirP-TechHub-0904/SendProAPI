const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const financialInfoDeleteByRider = async (userId) => {
  const rider = await getRiderByUserId(userId);

  const record = await prisma.financialInformation.findUnique({
    where: { riderId: rider.id },
  });

  if (!record) throw new Error("Financial information not found");

  await prisma.financialInformation.delete({
    where: { riderId: rider.id },
  });

  return true;
};

module.exports = financialInfoDeleteByRider;