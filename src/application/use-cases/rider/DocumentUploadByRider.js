const prisma = require("../../../infrastructure/database/prismaClient");
const uploadFile = require("../../../infrastructure/storage/uploadFile");
const getRiderByUserId = require("./GetRiderByUserId");

const documentUploadByRider = async (userId, file, data) => {
  if (!file) throw new Error("Document file is required");

  const rider = await getRiderByUserId(userId);

  const uploaded = await uploadFile(
    file,
    `riders/${rider.id}/documents`,
    rider.firstName || "rider"
  );

  return await prisma.riderDocument.create({
    data: {
      riderId: rider.id,
      documentType: data.documentType,
      fileUrl: uploaded.fileKey,
      fileName: file.originalname,
      verificationStatus: "PENDING",
    },
  });
};

module.exports = documentUploadByRider;