const prisma = require("../../../../infrastructure/database/prismaClient");

const interviewScheduleCreateByAdmin = async (riderId, adminUserId, data) => {
  const rider = await prisma.riderApplicant.findUnique({
    where: { id: riderId },
  });

  if (!rider) {
    throw new Error("Rider application not found");
  }

  const result = await prisma.$transaction(async (tx) => {
    const schedule = await tx.interviewSchedule.create({
      data: {
        riderId,
        scheduledBy: adminUserId,
        interviewDate: new Date(data.interviewDate),
        location: data.location,
        interviewType: data.interviewType,
        status: data.status || "SCHEDULED",
        notes: data.notes,
      },
    });

    await tx.riderApplicant.update({
      where: { id: riderId },
      data: { status: "INTERVIEW_SCHEDULED" },
    });

    await tx.applicationStatusHistory.create({
      data: {
        riderId,
        status: "INTERVIEW_SCHEDULED",
        note: "Interview scheduled",
        changedBy: adminUserId,
      },
    });

    return schedule;
  });

  return result;
};

module.exports = interviewScheduleCreateByAdmin;