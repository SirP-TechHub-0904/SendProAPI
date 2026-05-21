const bcrypt = require("bcryptjs");

const seedAdmin = async (prisma) => {
  const adminRole = await prisma.role.findUnique({
    where: { name: "HR/Admin" },
  });

  if (!adminRole) {
    throw new Error("HR/Admin role not found. Seed roles first.");
  }

  const passwordHash = await bcrypt.hash("12345678", 10);

  await prisma.user.upsert({
    where: { email: "admin@sendpro.com" },
    update: {
      roleId: adminRole.id,
      isActive: true,
    },
    create: {
      fullName: "System Admin",
      email: "admin@sendpro.com",
      phoneNumber: "08000000000",
      passwordHash,
      roleId: adminRole.id,
      isActive: true,
      emailVerified: true,
      phoneVerified: true,
    },
  });

  console.log("Default admin seeded successfully");
};

module.exports = seedAdmin;