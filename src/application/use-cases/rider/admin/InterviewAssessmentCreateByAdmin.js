const prisma = require("../../../../infrastructure/database/prismaClient");

const interviewAssessmentCreateByAdmin = async (riderId, adminUserId, data) => {
  const rider = await prisma.riderApplicant.findUnique({
    where: { id: riderId },
  });

  if (!rider) {
    throw new Error("Rider application not found");
  }

  const totalScore =
    (data.communicationScore || 0) +
    (data.smartnessScore || 0) +
    (data.attitudeScore || 0) +
    (data.areaKnowledgeScore || 0) +
    (data.honestyScore || 0) +
    (data.professionalismScore || 0) +
    (data.ridingExperienceScore || 0) +
    (data.appearanceScore || 0);

  return await prisma.interviewAssessment.create({
    data: {
      riderId,
      interviewerId: adminUserId,
      communicationScore: data.communicationScore,
      smartnessScore: data.smartnessScore,
      attitudeScore: data.attitudeScore,
      areaKnowledgeScore: data.areaKnowledgeScore,
      honestyScore: data.honestyScore,
      professionalismScore: data.professionalismScore,
      ridingExperienceScore: data.ridingExperienceScore,
      appearanceScore: data.appearanceScore,
      totalScore,
      comments: data.comments,
      recommendation: data.recommendation,
    },
  });
};

module.exports = interviewAssessmentCreateByAdmin;