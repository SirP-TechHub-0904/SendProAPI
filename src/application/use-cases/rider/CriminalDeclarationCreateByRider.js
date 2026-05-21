const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const criminalDeclarationCreateByRider = async (userId, data) => {
  const rider = await getRiderByUserId(userId);

  return await prisma.criminalDeclaration.upsert({
    where: { riderId: rider.id },
    update: data,
    create: {
      riderId: rider.id,
      ...data,
    },
  });
};

module.exports = criminalDeclarationCreateByRider;