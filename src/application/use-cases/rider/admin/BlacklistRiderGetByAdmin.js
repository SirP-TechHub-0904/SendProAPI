const prisma = require("../../../../infrastructure/database/prismaClient");

const blacklistRiderGetByAdmin = async () => {
  return await prisma.blacklistRecord.findMany({
    include: {
      rider: {
        include: {
          user: {
            select: {
              id: true,
              fullName: true,
              email: true,
              phoneNumber: true,
            },
          },
        },
      },
      blacklister: {
        select: {
          id: true,
          fullName: true,
          email: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
};

module.exports = blacklistRiderGetByAdmin;