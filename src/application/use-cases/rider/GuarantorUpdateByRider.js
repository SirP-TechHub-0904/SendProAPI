const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const guarantorUpdateByRider = async (userId, id, data) => {
  const rider = await getRiderByUserId(userId);

  const guarantor = await prisma.guarantor.findFirst({
    where: { id, riderId: rider.id },
  });

  if (!guarantor) throw new Error("Guarantor not found");

  return await prisma.guarantor.update({
    where: { id },
    data,
  });
};

module.exports = guarantorUpdateByRider;