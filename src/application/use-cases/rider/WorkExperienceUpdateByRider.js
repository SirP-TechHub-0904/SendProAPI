const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const workExperienceUpdateByRider = async (userId, id, data) => {
  const rider = await getRiderByUserId(userId);

  const record = await prisma.workExperience.findFirst({
    where: { id, riderId: rider.id },
  });

  if (!record) throw new Error("Work experience not found");

  return await prisma.workExperience.update({
    where: { id },
    data: {
      ...data,
      startDate: data.startDate ? new Date(data.startDate) : undefined,
      endDate: data.endDate ? new Date(data.endDate) : undefined,
    },
  });
};

module.exports = workExperienceUpdateByRider;