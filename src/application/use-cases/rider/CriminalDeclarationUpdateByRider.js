const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const criminalDeclarationUpdateByRider = async (userId, data) => {
  const rider = await getRiderByUserId(userId);

  const record = await prisma.criminalDeclaration.findUnique({
    where: { riderId: rider.id },
  });

  if (!record) throw new Error("Criminal declaration not found");

  return await prisma.criminalDeclaration.update({
    where: { riderId: rider.id },
    data,
  });
};

module.exports = criminalDeclarationUpdateByRider;