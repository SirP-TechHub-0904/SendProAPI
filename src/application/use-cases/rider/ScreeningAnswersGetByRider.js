const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const screeningAnswersGetByRider = async (userId) => {
  const rider = await getRiderByUserId(userId);

  return await prisma.screeningAnswer.findUnique({
    where: { riderId: rider.id },
  });
};

module.exports = screeningAnswersGetByRider;