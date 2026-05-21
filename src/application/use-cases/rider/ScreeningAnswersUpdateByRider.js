const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const screeningAnswersUpdateByRider = async (userId, data) => {
  const rider = await getRiderByUserId(userId);

  const record = await prisma.screeningAnswer.findUnique({
    where: { riderId: rider.id },
  });

  if (!record) throw new Error("Screening answers not found");

  return await prisma.screeningAnswer.update({
    where: { riderId: rider.id },
    data,
  });
};

module.exports = screeningAnswersUpdateByRider;