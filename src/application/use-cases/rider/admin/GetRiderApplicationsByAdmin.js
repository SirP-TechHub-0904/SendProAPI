const prisma = require("../../../../infrastructure/database/prismaClient");

const getRiderApplicationsByAdmin = async (query = {}) => {
  const page = Number(query.page) > 0 ? Number(query.page) : 1;
  const limit = Number(query.limit) > 0 ? Number(query.limit) : 10;

  const skip = (page - 1) * limit;

  const [totalRecords, applications] = await prisma.$transaction([
    prisma.riderApplicant.count(),

    prisma.riderApplicant.findMany({
      skip,
      take: limit,

      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            phoneNumber: true,
            isActive: true,
          },
        },
        documents: true,
        workExperiences: true,
        guarantors: true,
        nextOfKin: true,
        medicalInformation: true,
        criminalDeclaration: true,
        financialInformation: true,
        screeningAnswer: true,
        interviewSchedules: true,
        interviewAssessments: true,
        statusHistory: {
          orderBy: { createdAt: "desc" },
        },
        blacklistRecords: true,
      },

      orderBy: { createdAt: "desc" },
    }),
  ]);

  const totalPages = Math.ceil(totalRecords / limit);

  return {
    pagination: {
      page,
      limit,
      totalRecords,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },

    data: applications,
  };
};

module.exports = getRiderApplicationsByAdmin;