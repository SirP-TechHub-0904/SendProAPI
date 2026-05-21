const prisma = require("../../../../infrastructure/database/prismaClient");

const getRiderApplicationsTableByAdmin = async (query = {}) => {
  const page = Number(query.page) > 0 ? Number(query.page) : 1;
  const limit = Number(query.limit) > 0 ? Number(query.limit) : 10;

  const skip = (page - 1) * limit;

  const where = {};

  if (query.status) {
    where.status = query.status;
  }

  if (query.search) {
    where.OR = [
      {
        surname: {
          contains: query.search,
          mode: "insensitive",
        },
      },
      {
        firstName: {
          contains: query.search,
          mode: "insensitive",
        },
      },
      {
        user: {
          fullName: {
            contains: query.search,
            mode: "insensitive",
          },
        },
      },
      {
        user: {
          email: {
            contains: query.search,
            mode: "insensitive",
          },
        },
      },
      {
        user: {
          phoneNumber: {
            contains: query.search,
            mode: "insensitive",
          },
        },
      },
    ];
  }

  const [totalRecords, applications] = await prisma.$transaction([
    prisma.riderApplicant.count({
      where,
    }),

    prisma.riderApplicant.findMany({
      where,
      skip,
      take: limit,

      select: {
        id: true,
        surname: true,
        firstName: true,
        gender: true,
        preferredWorkLocation: true,
        status: true,
        createdAt: true,

        user: {
          select: {
            fullName: true,
            email: true,
            phoneNumber: true,
          },
        },

        interviewSchedules: {
          select: {
            interviewDate: true,
            status: true,
          },
          orderBy: {
            interviewDate: "desc",
          },
          take: 1,
        },

        interviewAssessments: {
          select: {
            totalScore: true,
            recommendation: true,
          },
          orderBy: {
            assessedAt: "desc",
          },
          take: 1,
        },
      },

      orderBy: {
        createdAt: "desc",
      },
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

module.exports = getRiderApplicationsTableByAdmin;