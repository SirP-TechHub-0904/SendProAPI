const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const screeningAnswersDeleteByRider = async (userId) => {
  const rider = await getRiderByUserId(userId);

  const record = await prisma.screeningAnswer.findUnique({
    where: { riderId: rider.id },
  });

  if (!record) throw new Error("Screening answers not found");

  await prisma.screeningAnswer.delete({
    where: { riderId: rider.id },
  });

  return true;
};

module.exports = screeningAnswersDeleteByRider;