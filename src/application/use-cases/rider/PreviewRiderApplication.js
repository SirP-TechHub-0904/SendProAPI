const prisma = require("../../../infrastructure/database/prismaClient");
const getPresignedUrl = require("../../../infrastructure/storage/getPresignedUrl");

const addPresignedUrl = async (fileKey) => {
  if (!fileKey) return null;
  return await getPresignedUrl(fileKey);
};

const previewRiderApplication = async (userId) => {
  const rider = await prisma.riderApplicant.findUnique({
    where: { userId },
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
      riderExperience: true,
      guarantors: true,
      nextOfKin: true,
      criminalDeclaration: true,
      medicalInformation: true,
      financialInformation: true,
      screeningAnswer: true,
      statusHistory: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!rider) {
    throw new Error("Rider application not found");
  }

  return {
    ...rider,

    passportPhotoUrl: rider.passportPhotoUrl,
    passportPhotoPresignedUrl: await addPresignedUrl(rider.passportPhotoUrl),

    documents: await Promise.all(
      rider.documents.map(async (doc) => ({
        ...doc,
        presignedUrl: await addPresignedUrl(doc.fileUrl),
      }))
    ),

    guarantors: await Promise.all(
      rider.guarantors.map(async (guarantor) => ({
        ...guarantor,
        validIdPresignedUrl: await addPresignedUrl(guarantor.validIdUrl),
      }))
    ),
  };
};

module.exports = previewRiderApplication;