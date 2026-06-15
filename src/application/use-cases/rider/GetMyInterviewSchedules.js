const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const getMyInterviewSchedules = async (userId) => {
  const rider = await getRiderByUserId(userId);

  return await prisma.interviewSchedule.findMany({
    where: { riderId: rider.id },
    orderBy: { interviewDate: "desc" },
  });
};

module.exports = getMyInterviewSchedules;
