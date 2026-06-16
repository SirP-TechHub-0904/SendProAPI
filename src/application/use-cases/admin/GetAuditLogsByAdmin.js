const prisma = require("../../../infrastructure/database/prismaClient");

const getAuditLogsByAdmin = async () => {
  return await prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: {
        select: {
          fullName: true,
          email: true,
        },
      },
    },
  });
};

module.exports = getAuditLogsByAdmin;
