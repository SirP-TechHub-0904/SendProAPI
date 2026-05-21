const prisma = require("../../../../infrastructure/database/prismaClient");

const interviewAssessmentGetByAdmin = async (riderId) => {
  return await prisma.interviewAssessment.findMany({
    where: { riderId },
    orderBy: { assessedAt: "desc" },
  });
};

module.exports = interviewAssessmentGetByAdmin;