const prisma = require("../../../infrastructure/database/prismaClient");
const uploadFile = require("../../../infrastructure/storage/uploadFile");
const deleteFile = require("../../../infrastructure/storage/deleteFile");
const getPresignedUrl = require("../../../infrastructure/storage/getPresignedUrl");
const getRiderByUserId = require("./GetRiderByUserId");

const passportPhotoUpdateByRider = async (userId, file) => {
  if (!file) {
    throw new Error("Passport photo is required");
  }

  const rider = await getRiderByUserId(userId);

  if (rider.passportPhotoUrl) {
    await deleteFile(rider.passportPhotoUrl);
  }

  const uploaded = await uploadFile(
    file,
    `riders/${rider.id}/passport`,
    rider.firstName || "rider"
  );

  const updated = await prisma.riderApplicant.update({
    where: { id: rider.id },
    data: {
      passportPhotoUrl: uploaded.fileKey,
    },
  });

  return {
    ...updated,
    passportPhotoPresignedUrl: await getPresignedUrl(updated.passportPhotoUrl),
  };
};

module.exports = passportPhotoUpdateByRider;