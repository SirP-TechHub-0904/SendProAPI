const prisma = require("../../../../infrastructure/database/prismaClient");

const getRiderApplicationByIdByAdmin = async (riderId) => {
  const rider = await prisma.riderApplicant.findUnique({
    where: { id: riderId },
    include: {
      user: {
        select: {
          id: true,
          fullName: true,
          email: true,
          phoneNumber: true,
          isActive: true,
        },
      },
      documents: true,
      workExperiences: true,
      guarantors: true,
      nextOfKin: true,
      medicalInformation: true,
      criminalDeclaration: true,
      financialInformation: true,
      screeningAnswer: true,
      interviewSchedules: true,
      interviewAssessments: true,
      statusHistory: {
        orderBy: { createdAt: "desc" },
      },
      blacklistRecords: true,
    },
  });

  if (!rider) {
    throw new Error("Rider application not found");
  }

  return rider;
};

module.exports = getRiderApplicationByIdByAdmin;