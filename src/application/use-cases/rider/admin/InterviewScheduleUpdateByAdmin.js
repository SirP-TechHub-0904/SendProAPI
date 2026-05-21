const prisma = require("../../../../infrastructure/database/prismaClient");

const interviewScheduleUpdateByAdmin = async (scheduleId, data) => {
  const schedule = await prisma.interviewSchedule.findUnique({
    where: { id: scheduleId },
  });

  if (!schedule) {
    throw new Error("Interview schedule not found");
  }

  return await prisma.interviewSchedule.update({
    where: { id: scheduleId },
    data: {
      interviewDate: data.interviewDate ? new Date(data.interviewDate) : undefined,
      location: data.location,
      interviewType: data.interviewType,
      status: data.status,
      notes: data.notes,
    },
  });
};

module.exports = interviewScheduleUpdateByAdmin;