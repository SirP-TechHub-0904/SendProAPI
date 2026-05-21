const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const screeningAnswersCreateByRider = async (userId, data) => {
  const rider = await getRiderByUserId(userId);

  return await prisma.screeningAnswer.upsert({
    where: { riderId: rider.id },
    update: data,
    create: {
      riderId: rider.id,
      ...data,
    },
  });
};

module.exports = screeningAnswersCreateByRider;