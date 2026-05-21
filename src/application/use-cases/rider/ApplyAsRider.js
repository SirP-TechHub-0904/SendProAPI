const prisma = require("../../../infrastructure/database/prismaClient");
const { hashPassword } = require("../../../shared/helpers/passwordHelper");

const applyAsRider = async (data) => {
  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [{ email: data.email }, { phoneNumber: data.phoneNumber }],
    },
  });

  if (existingUser) {
    throw new Error("Email or phone number already exists");
  }

  const userRole = await prisma.role.findUnique({
    where: { name: "User" },
  });

  if (!userRole) {
    throw new Error("User role not found. Please seed roles first.");
  }

  const passwordHash = await hashPassword(data.password);

  const result = await prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        phoneNumber: data.phoneNumber,
        passwordHash,
        roleId: userRole.id,
      },
    });

    const rider = await tx.riderApplicant.create({
      data: {
        userId: user.id,
        surname: data.surname,
        firstName: data.firstName,
        middleName: data.middleName,
        gender: data.gender,
        dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
        nationality: data.nationality,
        stateOfOrigin: data.stateOfOrigin,
        lga: data.lga,
        residentialAddress: data.residentialAddress,
        landmark: data.landmark,
        alternativePhone: data.alternativePhone,
        maritalStatus: data.maritalStatus,
        numberOfChildren: data.numberOfChildren,
        nin: data.nin,
        bvn: data.bvn,
        bloodGroup: data.bloodGroup,
        preferredWorkLocation: data.preferredWorkLocation,
        smartphoneType: data.smartphoneType,
        internetFamiliarity: data.internetFamiliarity,
        workSchedule: data.workSchedule,
        canWorkNight: data.canWorkNight,
        canWorkWeekends: data.canWorkWeekends,
        ownsSmartphone: data.ownsSmartphone,
        canUseGoogleMaps: data.canUseGoogleMaps,
        canUseSmartphone: data.canUseSmartphone,
        englishLevel: data.englishLevel,
        canRideLongHours: data.canRideLongHours,
        status: "DRAFT",
      },
    });

    await tx.applicationStatusHistory.create({
      data: {
        riderId: rider.id,
        status: "DRAFT",
        note: "Rider application created",
        changedBy: user.id,
      },
    });

    return { user, rider };
  });

  return {
    user: {
      id: result.user.id,
      fullName: result.user.fullName,
      email: result.user.email,
      phoneNumber: result.user.phoneNumber,
    },
    riderApplicant: {
      id: result.rider.id,
      status: result.rider.status,
    },
    nextAction: "Please login to continue your rider profile.",
  };
};

module.exports = applyAsRider;