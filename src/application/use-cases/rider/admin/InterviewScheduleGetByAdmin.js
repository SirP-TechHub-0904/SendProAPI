const prisma = require("../../../../infrastructure/database/prismaClient");

const interviewScheduleGetByAdmin = async (riderId) => {
  return await prisma.interviewSchedule.findMany({
    where: { riderId },
    orderBy: { interviewDate: "desc" },
  });
};

module.exports = interviewScheduleGetByAdmin;