const { z } = require("zod");

const optionalString = z.string().optional();
const optionalBoolean = z.boolean().optional();
const optionalNumber = z.coerce.number().optional();

const applyRiderSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  phoneNumber: z.string().min(5, "Phone number is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),

  surname: z.string().min(2, "Surname is required"),
  firstName: z.string().min(2, "First name is required"),
  middleName: optionalString,
  gender: z.string().min(2, "Gender is required"),
  dateOfBirth: optionalString,
  nationality: optionalString,
  stateOfOrigin: optionalString,
  lga: optionalString,
  residentialAddress: z.string().min(5, "Residential address is required"),
  landmark: optionalString,
  alternativePhone: optionalString,
  maritalStatus: optionalString,
  numberOfChildren: optionalNumber,
  nin: optionalString,
  bvn: optionalString,
  bloodGroup: optionalString,
  genotype: optionalString,
  preferredWorkLocation: optionalString,
  smartphoneType: optionalString,
  internetFamiliarity: optionalString,
  workSchedule: optionalString,
  canWorkNight: optionalBoolean,
  canWorkWeekends: optionalBoolean,
  ownsSmartphone: optionalBoolean,
  canUseGoogleMaps: optionalBoolean,
  canUseSmartphone: optionalBoolean,
  englishLevel: optionalString,
  canRideLongHours: optionalBoolean,
});

const updateRiderSchema = applyRiderSchema
  .omit({
    fullName: true,
    email: true,
    phoneNumber: true,
    password: true,
  })
  .partial();

const documentSchema = z.object({
  documentType: z.string().min(2, "Document type is required"),
});

const workExperienceSchema = z.object({
  companyName: optionalString,
  companyAddress: optionalString,
  positionHeld: optionalString,
  startDate: optionalString,
  endDate: optionalString,
  reasonForLeaving: optionalString,
  supervisorName: optionalString,
  supervisorPhone: optionalString,
  supervisorEmail: optionalString,
});

const guarantorSchema = z.object({
  fullName: optionalString,
  occupation: optionalString,
  officeAddress: optionalString,
  residentialAddress: optionalString,
  phoneNumber: optionalString,
  email: optionalString,
  relationship: optionalString,
  yearsKnown: optionalString,
  validIdUrl: optionalString,
});

const nextOfKinSchema = z.object({
  fullName: optionalString,
  relationship: optionalString,
  phoneNumber: optionalString,
  address: optionalString,
  occupation: optionalString,
});

const medicalInfoSchema = z.object({
  hasMedicalCondition: optionalBoolean,
  medicalCondition: optionalString,
  hasDisability: optionalBoolean,
  disabilityDetails: optionalString,
});

const criminalDeclarationSchema = z.object({
  arrestedBefore: optionalBoolean,
  arrestExplanation: optionalString,
  convictedBefore: optionalBoolean,
  convictionExplanation: optionalString,
  dismissedBefore: optionalBoolean,
  dismissalExplanation: optionalString,
  courtCase: optionalBoolean,
  courtCaseExplanation: optionalString,
  belongsToViolentGroup: optionalBoolean,
});

const financialInfoSchema = z.object({
  hasBankAccount: optionalBoolean,
  bankName: optionalString,
  accountNumber: optionalString,
  canHandleFinance: optionalBoolean,
  handledCustomerPayment: optionalBoolean,
});

const screeningAnswersSchema = z.object({
  whyJoinSendpro: optionalString,
  uniqueQuality: optionalString,
  difficultCustomerHandling: optionalString,
  customerConflict: optionalBoolean,
  customerConflictExplanation: optionalString,
  missingItemResponse: optionalString,
});

const updateRiderStatusSchema = z.object({
  status: z.enum([
    "DRAFT",
    "PENDING_REVIEW",
    "UNDER_VERIFICATION",
    "INTERVIEW_SCHEDULED",
    "APPROVED",
    "REJECTED",
    "BLACKLISTED",
  ]),
  note: optionalString,
});

const interviewScheduleSchema = z.object({
  interviewDate: z.string(),
  location: z.string().optional(),
  interviewType: z.string().optional(),
  status: z.string().optional(),
  notes: z.string().optional(),
});

const interviewAssessmentSchema = z.object({
  communicationScore: optionalNumber,
  smartnessScore: optionalNumber,
  attitudeScore: optionalNumber,
  areaKnowledgeScore: optionalNumber,
  honestyScore: optionalNumber,
  professionalismScore: optionalNumber,
  ridingExperienceScore: optionalNumber,
  appearanceScore: optionalNumber,
  comments: optionalString,
  recommendation: optionalString,
});

const blacklistSchema = z.object({
  reason: z.string().min(3, "Blacklist reason is required"),
});

module.exports = {
  applyRiderSchema,
  updateRiderSchema,
  updateRiderStatusSchema,

  documentSchema,
  workExperienceSchema,
  guarantorSchema,
  nextOfKinSchema,
  medicalInfoSchema,
  criminalDeclarationSchema,
  financialInfoSchema,
  screeningAnswersSchema,

  interviewScheduleSchema,
  interviewAssessmentSchema,
  blacklistSchema,
};
