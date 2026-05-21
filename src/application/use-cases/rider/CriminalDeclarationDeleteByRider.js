const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const criminalDeclarationDeleteByRider = async (userId) => {
  const rider = await getRiderByUserId(userId);

  const record = await prisma.criminalDeclaration.findUnique({
    where: { riderId: rider.id },
  });

  if (!record) throw new Error("Criminal declaration not found");

  await prisma.criminalDeclaration.delete({
    where: { riderId: rider.id },
  });

  return true;
};

module.exports = criminalDeclarationDeleteByRider;