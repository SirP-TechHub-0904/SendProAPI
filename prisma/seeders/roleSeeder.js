const seedRoles = async (prisma) => {
  const roles = [
    {
      name: "User",
      description: "Default application user role",
    },
    {
      name: "Applicant Rider",
      description: "Default rider applicant role",
    },
    {
      name: "HR/Admin",
      description: "Human resource and system admin role",
    },
    {
      name: "Operations Manager",
      description: "Operations management role",
    },
    {
      name: "Interview Officer",
      description: "Interview and assessment role",
    },
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where: { name: role.name },
      update: {
        description: role.description,
      },
      create: role,
    });
  }

  console.log("Roles seeded successfully");
};

module.exports = seedRoles;