const prisma = require("../../../infrastructure/database/prismaClient");
const getRiderByUserId = require("./GetRiderByUserId");

const criminalDeclarationGetByRider = async (userId) => {
  const rider = await getRiderByUserId(userId);

  return await prisma.criminalDeclaration.findUnique({
    where: { riderId: rider.id },
  });
};

module.exports = criminalDeclarationGetByRider;