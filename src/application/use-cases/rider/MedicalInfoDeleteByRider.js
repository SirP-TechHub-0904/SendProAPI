const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const medicalInfoDeleteByRider = async (userId) => {
  const rider = await getRiderByUserId(userId);

  const record = await prisma.medicalInformation.findUnique({
    where: { riderId: rider.id },
  });

  if (!record) throw new Error("Medical information not found");

  await prisma.medicalInformation.delete({
    where: { riderId: rider.id },
  });

  return true;
};

module.exports = medicalInfoDeleteByRider;