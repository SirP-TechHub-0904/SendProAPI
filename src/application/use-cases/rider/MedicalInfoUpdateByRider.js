const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const medicalInfoUpdateByRider = async (userId, data) => {
  const rider = await getRiderByUserId(userId);

  const record = await prisma.medicalInformation.findUnique({
    where: { riderId: rider.id },
  });

  if (!record) throw new Error("Medical information not found");

  return await prisma.medicalInformation.update({
    where: { riderId: rider.id },
    data,
  });
};

module.exports = medicalInfoUpdateByRider;