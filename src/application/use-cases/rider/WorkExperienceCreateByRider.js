const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const workExperienceCreateByRider = async (userId, data) => {
  const rider = await getRiderByUserId(userId);

  return await prisma.workExperience.create({
    data: {
      riderId: rider.id,
      ...data,
      startDate: data.startDate ? new Date(data.startDate) : undefined,
      endDate: data.endDate ? new Date(data.endDate) : undefined,
    },
  });
};

module.exports = workExperienceCreateByRider;