const prisma = require("../../../infrastructure/database/prismaClient");

const getRolesByAdmin = async () => {
  return await prisma.role.findMany({
    orderBy: { createdAt: "asc" },
  });
};

module.exports = getRolesByAdmin;
