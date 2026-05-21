const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const guarantorDeleteByRider = async (userId, id) => {
  const rider = await getRiderByUserId(userId);

  const guarantor = await prisma.guarantor.findFirst({
    where: { id, riderId: rider.id },
  });

  if (!guarantor) throw new Error("Guarantor not found");

  await prisma.guarantor.delete({ where: { id } });

  return true;
};

module.exports = guarantorDeleteByRider;