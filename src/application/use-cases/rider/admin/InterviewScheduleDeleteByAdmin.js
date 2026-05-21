const prisma = require("../../../../infrastructure/database/prismaClient");

const interviewScheduleDeleteByAdmin = async (scheduleId) => {
  const schedule = await prisma.interviewSchedule.findUnique({
    where: { id: scheduleId },
  });

  if (!schedule) {
    throw new Error("Interview schedule not found");
  }

  await prisma.interviewSchedule.delete({
    where: { id: scheduleId },
  });

  return true;
};

module.exports = interviewScheduleDeleteByAdmin;