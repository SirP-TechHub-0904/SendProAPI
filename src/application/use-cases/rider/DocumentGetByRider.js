const prisma = require("../../../infrastructure/database/prismaClient");
const getPresignedUrl = require("../../../infrastructure/storage/getPresignedUrl");
const getRiderByUserId = require("./GetRiderByUserId");

const documentGetByRider = async (userId) => {
  const rider = await getRiderByUserId(userId);

  const documents = await prisma.riderDocument.findMany({
    where: { riderId: rider.id },
    orderBy: { uploadedAt: "desc" },
  });

  return await Promise.all(
    documents.map(async (doc) => ({
      ...doc,
      presignedUrl: doc.fileUrl ? await getPresignedUrl(doc.fileUrl) : null,
    }))
  );
};

module.exports = documentGetByRider;