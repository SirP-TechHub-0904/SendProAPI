const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const medicalInfoGetByRider = async (userId) => {
  const rider = await getRiderByUserId(userId);

  return await prisma.medicalInformation.findUnique({
    where: { riderId: rider.id },
  });
};

module.exports = medicalInfoGetByRider;