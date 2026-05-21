const prisma = require("../../../../infrastructure/database/prismaClient");

const interviewAssessmentDeleteByAdmin = async (assessmentId) => {
  const assessment = await prisma.interviewAssessment.findUnique({
    where: { id: assessmentId },
  });

  if (!assessment) {
    throw new Error("Interview assessment not found");
  }

  await prisma.interviewAssessment.delete({
    where: { id: assessmentId },
  });

  return true;
};

module.exports = interviewAssessmentDeleteByAdmin;