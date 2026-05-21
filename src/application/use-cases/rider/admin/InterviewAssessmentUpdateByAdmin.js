const prisma = require("../../../../infrastructure/database/prismaClient");

const interviewAssessmentUpdateByAdmin = async (assessmentId, data) => {
  const assessment = await prisma.interviewAssessment.findUnique({
    where: { id: assessmentId },
  });

  if (!assessment) {
    throw new Error("Interview assessment not found");
  }

  const totalScore =
    (data.communicationScore ?? assessment.communicationScore ?? 0) +
    (data.smartnessScore ?? assessment.smartnessScore ?? 0) +
    (data.attitudeScore ?? assessment.attitudeScore ?? 0) +
    (data.areaKnowledgeScore ?? assessment.areaKnowledgeScore ?? 0) +
    (data.honestyScore ?? assessment.honestyScore ?? 0) +
    (data.professionalismScore ?? assessment.professionalismScore ?? 0) +
    (data.ridingExperienceScore ?? assessment.ridingExperienceScore ?? 0) +
    (data.appearanceScore ?? assessment.appearanceScore ?? 0);

  return await prisma.interviewAssessment.update({
    where: { id: assessmentId },
    data: {
      ...data,
      totalScore,
    },
  });
};

module.exports = interviewAssessmentUpdateByAdmin;