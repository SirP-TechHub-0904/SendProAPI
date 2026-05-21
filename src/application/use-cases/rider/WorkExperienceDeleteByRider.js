const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const workExperienceDeleteByRider = async (userId, id) => {
  const rider = await getRiderByUserId(userId);

  const record = await prisma.workExperience.findFirst({
    where: { id, riderId: rider.id },
  });

  if (!record) throw new Error("Work experience not found");

  await prisma.workExperience.delete({ where: { id } });

  return true;
};

module.exports = workExperienceDeleteByRider;