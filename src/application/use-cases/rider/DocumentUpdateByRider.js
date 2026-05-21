const prisma = require("../../../infrastructure/database/prismaClient");
const uploadFile = require("../../../infrastructure/storage/uploadFile");
const deleteFile = require("../../../infrastructure/storage/deleteFile");
const getRiderByUserId = require("./GetRiderByUserId");

const documentUpdateByRider = async (userId, documentId, file, data) => {
  const rider = await getRiderByUserId(userId);

  const document = await prisma.riderDocument.findFirst({
    where: { id: documentId, riderId: rider.id },
  });

  if (!document) throw new Error("Document not found");

  let fileUrl = document.fileUrl;
  let fileName = document.fileName;

  if (file) {
    if (document.fileUrl) {
      await deleteFile(document.fileUrl);
    }

    const uploaded = await uploadFile(
      file,
      `riders/${rider.id}/documents`,
      rider.firstName || "rider"
    );

    fileUrl = uploaded.fileKey;
    fileName = file.originalname;
  }

  return await prisma.riderDocument.update({
    where: { id: document.id },
    data: {
      documentType: data.documentType || document.documentType,
      fileUrl,
      fileName,
      verificationStatus: "PENDING",
    },
  });
};

module.exports = documentUpdateByRider;