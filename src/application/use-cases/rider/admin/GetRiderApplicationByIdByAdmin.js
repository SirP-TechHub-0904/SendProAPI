const prisma = require("../../../../infrastructure/database/prismaClient");
const getPresignedUrl = require("../../../../infrastructure/storage/getPresignedUrl");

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

  // Map presigned URLs for Admin
  const mappedDocuments = await Promise.all(
    rider.documents.map(async (doc) => ({
      ...doc,
      presignedUrl: doc.fileUrl ? await getPresignedUrl(doc.fileUrl) : null,
    }))
  );

  const mappedGuarantors = await Promise.all(
    rider.guarantors.map(async (g) => ({
      ...g,
      validIdPresignedUrl: g.validIdUrl ? await getPresignedUrl(g.validIdUrl) : null,
    }))
  );

  const passportPhotoPresignedUrl = rider.passportPhotoUrl ? await getPresignedUrl(rider.passportPhotoUrl) : null;

  return {
    ...rider,
    documents: mappedDocuments,
    guarantors: mappedGuarantors,
    passportPhotoPresignedUrl,
  };
};

module.exports = getRiderApplicationByIdByAdmin;