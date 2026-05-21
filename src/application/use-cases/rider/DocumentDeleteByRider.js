const prisma = require("../../../infrastructure/database/prismaClient");
const deleteFile = require("../../../infrastructure/storage/deleteFile");
const getRiderByUserId = require("./GetRiderByUserId");

const documentDeleteByRider = async (userId, documentId) => {
  const rider = await getRiderByUserId(userId);

  const document = await prisma.riderDocument.findFirst({
    where: { id: documentId, riderId: rider.id },
  });

  if (!document) throw new Error("Document not found");

  if (document.fileUrl) {
    await deleteFile(document.fileUrl);
  }

  await prisma.riderDocument.delete({
    where: { id: document.id },
  });

  return true;
};

module.exports = documentDeleteByRider;