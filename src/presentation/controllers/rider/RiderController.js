const applyAsRider = require("../../../application/use-cases/rider/ApplyAsRider");
const updateMyRiderProfile = require("../../../application/use-cases/rider/UpdateMyRiderProfile");
const submitRiderApplication = require("../../../application/use-cases/rider/SubmitRiderApplication");
const getRiders = require("../../../application/use-cases/rider/GetRiders");
const getRiderById = require("../../../application/use-cases/rider/GetRiderById");
const updateRiderStatus = require("../../../application/use-cases/rider/UpdateRiderStatus");

const documentUploadByRider = require("../../../application/use-cases/rider/DocumentUploadByRider");
const documentGetByRider = require("../../../application/use-cases/rider/DocumentGetByRider");
const documentUpdateByRider = require("../../../application/use-cases/rider/DocumentUpdateByRider");
const documentDeleteByRider = require("../../../application/use-cases/rider/DocumentDeleteByRider");

const workExperienceCreateByRider = require("../../../application/use-cases/rider/WorkExperienceCreateByRider");
const workExperienceGetByRider = require("../../../application/use-cases/rider/WorkExperienceGetByRider");
const workExperienceUpdateByRider = require("../../../application/use-cases/rider/WorkExperienceUpdateByRider");
const workExperienceDeleteByRider = require("../../../application/use-cases/rider/WorkExperienceDeleteByRider");

const guarantorCreateByRider = require("../../../application/use-cases/rider/GuarantorCreateByRider");
const guarantorGetByRider = require("../../../application/use-cases/rider/GuarantorGetByRider");
const guarantorUpdateByRider = require("../../../application/use-cases/rider/GuarantorUpdateByRider");
const guarantorDeleteByRider = require("../../../application/use-cases/rider/GuarantorDeleteByRider");

const nextOfKinCreateByRider = require("../../../application/use-cases/rider/NextOfKinCreateByRider");
const nextOfKinGetByRider = require("../../../application/use-cases/rider/NextOfKinGetByRider");
const nextOfKinUpdateByRider = require("../../../application/use-cases/rider/NextOfKinUpdateByRider");
const nextOfKinDeleteByRider = require("../../../application/use-cases/rider/NextOfKinDeleteByRider");

const medicalInfoCreateByRider = require("../../../application/use-cases/rider/MedicalInfoCreateByRider");
const medicalInfoGetByRider = require("../../../application/use-cases/rider/MedicalInfoGetByRider");
const medicalInfoUpdateByRider = require("../../../application/use-cases/rider/MedicalInfoUpdateByRider");
const medicalInfoDeleteByRider = require("../../../application/use-cases/rider/MedicalInfoDeleteByRider");

const criminalDeclarationCreateByRider = require("../../../application/use-cases/rider/CriminalDeclarationCreateByRider");
const criminalDeclarationGetByRider = require("../../../application/use-cases/rider/CriminalDeclarationGetByRider");
const criminalDeclarationUpdateByRider = require("../../../application/use-cases/rider/CriminalDeclarationUpdateByRider");
const criminalDeclarationDeleteByRider = require("../../../application/use-cases/rider/CriminalDeclarationDeleteByRider");

const financialInfoCreateByRider = require("../../../application/use-cases/rider/FinancialInfoCreateByRider");
const financialInfoGetByRider = require("../../../application/use-cases/rider/FinancialInfoGetByRider");
const financialInfoUpdateByRider = require("../../../application/use-cases/rider/FinancialInfoUpdateByRider");
const financialInfoDeleteByRider = require("../../../application/use-cases/rider/FinancialInfoDeleteByRider");

const screeningAnswersCreateByRider = require("../../../application/use-cases/rider/ScreeningAnswersCreateByRider");
const screeningAnswersGetByRider = require("../../../application/use-cases/rider/ScreeningAnswersGetByRider");
const screeningAnswersUpdateByRider = require("../../../application/use-cases/rider/ScreeningAnswersUpdateByRider");
const screeningAnswersDeleteByRider = require("../../../application/use-cases/rider/ScreeningAnswersDeleteByRider");

const passportPhotoUpdateByRider = require("../../../application/use-cases/rider/PassportPhotoUpdateByRider");
const previewRiderApplication = require("../../../application/use-cases/rider/PreviewRiderApplication");

const getMyInterviewSchedules = require("../../../application/use-cases/rider/GetMyInterviewSchedules");
const getMyNotifications = require("../../../application/use-cases/rider/GetMyNotifications");
const markNotificationRead = require("../../../application/use-cases/rider/MarkNotificationRead");

// ADMIN USE CASES
const getRiderApplicationsByAdmin = require("../../../application/use-cases/rider/admin/GetRiderApplicationsByAdmin");
const getRiderApplicationByIdByAdmin = require("../../../application/use-cases/rider/admin/GetRiderApplicationByIdByAdmin");
const updateRiderStatusByAdmin = require("../../../application/use-cases/rider/admin/UpdateRiderStatusByAdmin");

const interviewScheduleCreateByAdmin = require("../../../application/use-cases/rider/admin/InterviewScheduleCreateByAdmin");
const interviewScheduleGetByAdmin = require("../../../application/use-cases/rider/admin/InterviewScheduleGetByAdmin");
const interviewScheduleUpdateByAdmin = require("../../../application/use-cases/rider/admin/InterviewScheduleUpdateByAdmin");
const interviewScheduleDeleteByAdmin = require("../../../application/use-cases/rider/admin/InterviewScheduleDeleteByAdmin");

const interviewAssessmentCreateByAdmin = require("../../../application/use-cases/rider/admin/InterviewAssessmentCreateByAdmin");
const interviewAssessmentGetByAdmin = require("../../../application/use-cases/rider/admin/InterviewAssessmentGetByAdmin");
const interviewAssessmentUpdateByAdmin = require("../../../application/use-cases/rider/admin/InterviewAssessmentUpdateByAdmin");
const interviewAssessmentDeleteByAdmin = require("../../../application/use-cases/rider/admin/InterviewAssessmentDeleteByAdmin");

const blacklistRiderCreateByAdmin = require("../../../application/use-cases/rider/admin/BlacklistRiderCreateByAdmin");
const blacklistRiderGetByAdmin = require("../../../application/use-cases/rider/admin/BlacklistRiderGetByAdmin");

const statusHistoryGetByAdmin = require("../../../application/use-cases/rider/admin/StatusHistoryGetByAdmin");

const getRiderApplicationsTableByAdmin = require("../../../application/use-cases/rider/admin/GetRiderApplicationsTableByAdmin");

 const viewDocumentByKey = require("../../../application/use-cases/rider/ViewDocumentByKey");


const {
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
} = require("../../validators/riderValidator");

const { successResponse } = require("../../../shared/responses/apiResponse");

const apply = async (req, res, next) => {
  try {
    const data = applyRiderSchema.parse(req.body);
    const result = await applyAsRider(data);

    return successResponse(
      res,
      "Rider application created successfully. Please login to continue.",
      result,
      201
    );
  } catch (error) {
    next(error);
  }
};

const updateMyProfile = async (req, res, next) => {
  try {
    const data = updateRiderSchema.parse(req.body);
    const result = await updateMyRiderProfile(req.user.id, data);

    return successResponse(res, "Rider application updated successfully", result);
  } catch (error) {
    next(error);
  }
};

const submitApplication = async (req, res, next) => {
  try {
    const result = await submitRiderApplication(req.user.id);

    return successResponse(res, "Rider application submitted successfully", result);
  } catch (error) {
    next(error);
  }
};

const getMyRiderProfile = async (req, res, next) => {
  try {
    return successResponse(res, "Rider profile fetched successfully", req.user.riderApplicant);
  } catch (error) {
    next(error);
  }
};

const getAll = async (req, res, next) => {
  try {
    const result = await getRiders();
    return successResponse(res, "Rider applications fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const result = await getRiderById(req.params.id);
    return successResponse(res, "Rider application fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

const updateStatus = async (req, res, next) => {
  try {
    const data = updateRiderStatusSchema.parse(req.body);
    const result = await updateRiderStatus(req.params.id, req.user.id, data);

    return successResponse(res, "Rider status updated successfully", result);
  } catch (error) {
    next(error);
  }
};

// DOCUMENTS
const uploadDocument = async (req, res, next) => {
  try {
    const data = documentSchema.parse(req.body);
    const result = await documentUploadByRider(req.user.id, req.file, data);

    return successResponse(res, "Document uploaded successfully", result, 201);
  } catch (error) {
    next(error);
  }
};

const getDocuments = async (req, res, next) => {
  try {
    const result = await documentGetByRider(req.user.id);
    return successResponse(res, "Documents fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

const updateDocument = async (req, res, next) => {
  try {
    const data = documentSchema.partial().parse(req.body);
    const result = await documentUpdateByRider(req.user.id, req.params.id, req.file, data);

    return successResponse(res, "Document updated successfully", result);
  } catch (error) {
    next(error);
  }
};

const viewDocument = async (req, res, next) => {
  try {
    const result = await viewDocumentByKey(req.query.fileKey);

    return successResponse(
      res,
      "Document URL generated successfully",
      result
    );
  } catch (error) {
    next(error);
  }
};

const deleteDocument = async (req, res, next) => {
  try {
    await documentDeleteByRider(req.user.id, req.params.id);
    return successResponse(res, "Document deleted successfully");
  } catch (error) {
    next(error);
  }
};

// WORK EXPERIENCE
const createWorkExperience = async (req, res, next) => {
  try {
    const data = workExperienceSchema.parse(req.body);
    const result = await workExperienceCreateByRider(req.user.id, data);

    return successResponse(res, "Work experience created successfully", result, 201);
  } catch (error) {
    next(error);
  }
};

const getWorkExperiences = async (req, res, next) => {
  try {
    const result = await workExperienceGetByRider(req.user.id);
    return successResponse(res, "Work experiences fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

const updateWorkExperience = async (req, res, next) => {
  try {
    const data = workExperienceSchema.partial().parse(req.body);
    const result = await workExperienceUpdateByRider(req.user.id, req.params.id, data);

    return successResponse(res, "Work experience updated successfully", result);
  } catch (error) {
    next(error);
  }
};

const deleteWorkExperience = async (req, res, next) => {
  try {
    await workExperienceDeleteByRider(req.user.id, req.params.id);
    return successResponse(res, "Work experience deleted successfully");
  } catch (error) {
    next(error);
  }
};

// GUARANTOR
const createGuarantor = async (req, res, next) => {
  try {
    const data = guarantorSchema.parse(req.body);
    const result = await guarantorCreateByRider(req.user.id, data);

    return successResponse(res, "Guarantor created successfully", result, 201);
  } catch (error) {
    next(error);
  }
};

const getGuarantors = async (req, res, next) => {
  try {
    const result = await guarantorGetByRider(req.user.id);
    return successResponse(res, "Guarantors fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

const updateGuarantor = async (req, res, next) => {
  try {
    const data = guarantorSchema.partial().parse(req.body);
    const result = await guarantorUpdateByRider(req.user.id, req.params.id, data);

    return successResponse(res, "Guarantor updated successfully", result);
  } catch (error) {
    next(error);
  }
};

const deleteGuarantor = async (req, res, next) => {
  try {
    await guarantorDeleteByRider(req.user.id, req.params.id);
    return successResponse(res, "Guarantor deleted successfully");
  } catch (error) {
    next(error);
  }
};

// NEXT OF KIN
const createNextOfKin = async (req, res, next) => {
  try {
    const data = nextOfKinSchema.parse(req.body);
    const result = await nextOfKinCreateByRider(req.user.id, data);

    return successResponse(res, "Next of kin saved successfully", result, 201);
  } catch (error) {
    next(error);
  }
};

const getNextOfKin = async (req, res, next) => {
  try {
    const result = await nextOfKinGetByRider(req.user.id);
    return successResponse(res, "Next of kin fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

const updateNextOfKin = async (req, res, next) => {
  try {
    const data = nextOfKinSchema.partial().parse(req.body);
    const result = await nextOfKinUpdateByRider(req.user.id, data);

    return successResponse(res, "Next of kin updated successfully", result);
  } catch (error) {
    next(error);
  }
};

const deleteNextOfKin = async (req, res, next) => {
  try {
    await nextOfKinDeleteByRider(req.user.id);
    return successResponse(res, "Next of kin deleted successfully");
  } catch (error) {
    next(error);
  }
};

// MEDICAL INFO
const createMedicalInfo = async (req, res, next) => {
  try {
    const data = medicalInfoSchema.parse(req.body);
    const result = await medicalInfoCreateByRider(req.user.id, data);

    return successResponse(res, "Medical information saved successfully", result, 201);
  } catch (error) {
    next(error);
  }
};

const getMedicalInfo = async (req, res, next) => {
  try {
    const result = await medicalInfoGetByRider(req.user.id);
    return successResponse(res, "Medical information fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

const updateMedicalInfo = async (req, res, next) => {
  try {
    const data = medicalInfoSchema.partial().parse(req.body);
    const result = await medicalInfoUpdateByRider(req.user.id, data);

    return successResponse(res, "Medical information updated successfully", result);
  } catch (error) {
    next(error);
  }
};

const deleteMedicalInfo = async (req, res, next) => {
  try {
    await medicalInfoDeleteByRider(req.user.id);
    return successResponse(res, "Medical information deleted successfully");
  } catch (error) {
    next(error);
  }
};

// CRIMINAL DECLARATION
const createCriminalDeclaration = async (req, res, next) => {
  try {
    const data = criminalDeclarationSchema.parse(req.body);
    const result = await criminalDeclarationCreateByRider(req.user.id, data);

    return successResponse(res, "Criminal declaration saved successfully", result, 201);
  } catch (error) {
    next(error);
  }
};

const getCriminalDeclaration = async (req, res, next) => {
  try {
    const result = await criminalDeclarationGetByRider(req.user.id);
    return successResponse(res, "Criminal declaration fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

const updateCriminalDeclaration = async (req, res, next) => {
  try {
    const data = criminalDeclarationSchema.partial().parse(req.body);
    const result = await criminalDeclarationUpdateByRider(req.user.id, data);

    return successResponse(res, "Criminal declaration updated successfully", result);
  } catch (error) {
    next(error);
  }
};

const deleteCriminalDeclaration = async (req, res, next) => {
  try {
    await criminalDeclarationDeleteByRider(req.user.id);
    return successResponse(res, "Criminal declaration deleted successfully");
  } catch (error) {
    next(error);
  }
};

// FINANCIAL INFO
const createFinancialInfo = async (req, res, next) => {
  try {
    const data = financialInfoSchema.parse(req.body);
    const result = await financialInfoCreateByRider(req.user.id, data);

    return successResponse(res, "Financial information saved successfully", result, 201);
  } catch (error) {
    next(error);
  }
};

const getFinancialInfo = async (req, res, next) => {
  try {
    const result = await financialInfoGetByRider(req.user.id);
    return successResponse(res, "Financial information fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

const updateFinancialInfo = async (req, res, next) => {
  try {
    const data = financialInfoSchema.partial().parse(req.body);
    const result = await financialInfoUpdateByRider(req.user.id, data);

    return successResponse(res, "Financial information updated successfully", result);
  } catch (error) {
    next(error);
  }
};

const deleteFinancialInfo = async (req, res, next) => {
  try {
    await financialInfoDeleteByRider(req.user.id);
    return successResponse(res, "Financial information deleted successfully");
  } catch (error) {
    next(error);
  }
};

// SCREENING ANSWERS
const createScreeningAnswers = async (req, res, next) => {
  try {
    const data = screeningAnswersSchema.parse(req.body);
    const result = await screeningAnswersCreateByRider(req.user.id, data);

    return successResponse(res, "Screening answers saved successfully", result, 201);
  } catch (error) {
    next(error);
  }
};

const getScreeningAnswers = async (req, res, next) => {
  try {
    const result = await screeningAnswersGetByRider(req.user.id);
    return successResponse(res, "Screening answers fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

const updateScreeningAnswers = async (req, res, next) => {
  try {
    const data = screeningAnswersSchema.partial().parse(req.body);
    const result = await screeningAnswersUpdateByRider(req.user.id, data);

    return successResponse(res, "Screening answers updated successfully", result);
  } catch (error) {
    next(error);
  }
};

const deleteScreeningAnswers = async (req, res, next) => {
  try {
    await screeningAnswersDeleteByRider(req.user.id);
    return successResponse(res, "Screening answers deleted successfully");
  } catch (error) {
    next(error);
  }
};

const updatePassportPhoto = async (req, res, next) => {
  try {
    const result = await passportPhotoUpdateByRider(req.user.id, req.file);

    return successResponse(res, "Passport photo updated successfully", result);
  } catch (error) {
    next(error);
  }
};

const previewApplication = async (req, res, next) => {
  try {
    const result = await previewRiderApplication(req.user.id);

    return successResponse(
      res,
      "Rider application preview fetched successfully",
      result
    );
  } catch (error) {
    next(error);
  }
};


// ADMIN APPLICATIONS
const getAdminApplications = async (req, res, next) => {
  try {
    const result = await getRiderApplicationsByAdmin(req.query);

    return successResponse(
      res,
      "Rider applications fetched successfully",
      result
    );
  } catch (error) {
    next(error);
  }
};

const getAdminApplicationsTable = async (req, res, next) => {
  try {
    const result = await getRiderApplicationsTableByAdmin(req.query);

    return successResponse(
      res,
      "Rider applications table fetched successfully",
      result
    );
  } catch (error) {
    next(error);
  }
};


const getAdminApplicationById = async (req, res, next) => {
  try {
    const result = await getRiderApplicationByIdByAdmin(req.params.id);

    return successResponse(
      res,
      "Rider application fetched successfully",
      result
    );
  } catch (error) {
    next(error);
  }
};

const updateAdminApplicationStatus = async (req, res, next) => {
  try {
    const data = updateRiderStatusSchema.parse(req.body);

    const result = await updateRiderStatusByAdmin(
      req.params.id,
      req.user.id,
      data
    );

    return successResponse(
      res,
      "Rider status updated successfully",
      result
    );
  } catch (error) {
    next(error);
  }
};

// INTERVIEW SCHEDULE
const createInterviewSchedule = async (req, res, next) => {
  try {
    const result = await interviewScheduleCreateByAdmin(
      req.params.id,
      req.user.id,
      req.body
    );

    return successResponse(
      res,
      "Interview scheduled successfully",
      result,
      201
    );
  } catch (error) {
    next(error);
  }
};

const getInterviewSchedules = async (req, res, next) => {
  try {
    const result = await interviewScheduleGetByAdmin(req.params.id);

    return successResponse(
      res,
      "Interview schedules fetched successfully",
      result
    );
  } catch (error) {
    next(error);
  }
};

const updateInterviewSchedule = async (req, res, next) => {
  try {
    const result = await interviewScheduleUpdateByAdmin(
      req.params.id,
      req.body
    );

    return successResponse(
      res,
      "Interview schedule updated successfully",
      result
    );
  } catch (error) {
    next(error);
  }
};

const deleteInterviewSchedule = async (req, res, next) => {
  try {
    await interviewScheduleDeleteByAdmin(req.params.id);

    return successResponse(
      res,
      "Interview schedule deleted successfully"
    );
  } catch (error) {
    next(error);
  }
};

// INTERVIEW ASSESSMENT
const createInterviewAssessment = async (req, res, next) => {
  try {
    const result = await interviewAssessmentCreateByAdmin(
      req.params.id,
      req.user.id,
      req.body
    );

    return successResponse(
      res,
      "Interview assessment created successfully",
      result,
      201
    );
  } catch (error) {
    next(error);
  }
};

const getInterviewAssessments = async (req, res, next) => {
  try {
    const result = await interviewAssessmentGetByAdmin(req.params.id);

    return successResponse(
      res,
      "Interview assessments fetched successfully",
      result
    );
  } catch (error) {
    next(error);
  }
};

const updateInterviewAssessment = async (req, res, next) => {
  try {
    const result = await interviewAssessmentUpdateByAdmin(
      req.params.id,
      req.body
    );

    return successResponse(
      res,
      "Interview assessment updated successfully",
      result
    );
  } catch (error) {
    next(error);
  }
};

const deleteInterviewAssessment = async (req, res, next) => {
  try {
    await interviewAssessmentDeleteByAdmin(req.params.id);

    return successResponse(
      res,
      "Interview assessment deleted successfully"
    );
  } catch (error) {
    next(error);
  }
};

// BLACKLIST
const createBlacklist = async (req, res, next) => {
  try {
    const result = await blacklistRiderCreateByAdmin(
      req.params.id,
      req.user.id,
      req.body
    );

    return successResponse(
      res,
      "Rider blacklisted successfully",
      result,
      201
    );
  } catch (error) {
    next(error);
  }
};

const getBlacklist = async (req, res, next) => {
  try {
    const result = await blacklistRiderGetByAdmin();

    return successResponse(
      res,
      "Blacklist records fetched successfully",
      result
    );
  } catch (error) {
    next(error);
  }
};

// STATUS HISTORY
const getStatusHistory = async (req, res, next) => {
  try {
    const result = await statusHistoryGetByAdmin(req.params.id);

    return successResponse(
      res,
      "Status history fetched successfully",
      result
    );
  } catch (error) {
    next(error);
  }
};

// RIDER INTERVIEWS & NOTIFICATIONS
const getMyInterviews = async (req, res, next) => {
  try {
    const result = await getMyInterviewSchedules(req.user.id);
    return successResponse(res, "Interview schedules fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

const getNotifications = async (req, res, next) => {
  try {
    const result = await getMyNotifications(req.user.id);
    return successResponse(res, "Notifications fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

const markNotificationAsRead = async (req, res, next) => {
  try {
    const result = await markNotificationRead(req.user.id, req.params.id);
    return successResponse(res, "Notification marked as read successfully", result);
  } catch (error) {
    next(error);
  }
};











module.exports = {
  apply,
  updateMyProfile,
  submitApplication,
  getMyRiderProfile,
  getAll,
  getById,
  updateStatus,

  uploadDocument,
  getDocuments,
  updateDocument,
  deleteDocument,

  createWorkExperience,
  getWorkExperiences,
  updateWorkExperience,
  deleteWorkExperience,

  createGuarantor,
  getGuarantors,
  updateGuarantor,
  deleteGuarantor,

  createNextOfKin,
  getNextOfKin,
  updateNextOfKin,
  deleteNextOfKin,

  createMedicalInfo,
  getMedicalInfo,
  updateMedicalInfo,
  deleteMedicalInfo,

  createCriminalDeclaration,
  getCriminalDeclaration,
  updateCriminalDeclaration,
  deleteCriminalDeclaration,

  createFinancialInfo,
  getFinancialInfo,
  updateFinancialInfo,
  deleteFinancialInfo,

  createScreeningAnswers,
  getScreeningAnswers,
  updateScreeningAnswers,
  deleteScreeningAnswers,
  updatePassportPhoto,
  previewApplication,

  getMyInterviews,
  getNotifications,
  markNotificationAsRead,

  // ADMIN
getAdminApplications,
getAdminApplicationsTable,
getAdminApplicationById,
updateAdminApplicationStatus,

createInterviewSchedule,
getInterviewSchedules,
updateInterviewSchedule,
deleteInterviewSchedule,

createInterviewAssessment,
getInterviewAssessments,
updateInterviewAssessment,
deleteInterviewAssessment,

createBlacklist,
getBlacklist,

getStatusHistory,
viewDocument,
};