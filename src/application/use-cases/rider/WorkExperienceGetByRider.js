const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const workExperienceGetByRider = async (userId) => {
  const rider = await getRiderByUserId(userId);

  return await prisma.workExperience.findMany({
    where: { riderId: rider.id },
    orderBy: { createdAt: "desc" },
  });
};

module.exports = workExperienceGetByRider;