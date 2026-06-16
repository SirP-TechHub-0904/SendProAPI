const prisma = require("../../../infrastructure/database/prismaClient");

const updateUserByAdmin = async (userId, adminId, data) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new Error("User not found");
  }

  const result = await prisma.$transaction(async (tx) => {
    const updatedUser = await tx.user.update({
      where: { id: userId },
      data: {
        fullName: data.fullName !== undefined ? data.fullName : user.fullName,
        email: data.email !== undefined ? data.email : user.email,
        phoneNumber: data.phoneNumber !== undefined ? data.phoneNumber : user.phoneNumber,
        roleId: data.roleId !== undefined ? data.roleId : user.roleId,
        isActive: data.isActive !== undefined ? data.isActive : user.isActive,
      },
    });

    await tx.auditLog.create({
      data: {
        userId: adminId,
        action: "UPDATE_SYSTEM_USER",
        entityName: "User",
        entityId: userId,
        ipAddress: "System",
      },
    });

    return updatedUser;
  });

  return result;
};

module.exports = updateUserByAdmin;
