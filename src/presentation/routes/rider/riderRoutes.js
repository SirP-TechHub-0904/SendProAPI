const express = require("express");
const RiderController = require("../../controllers/rider/RiderController");
const authMiddleware = require("../../middlewares/authMiddleware");
const roleMiddleware = require("../../middlewares/roleMiddleware");
const upload = require("../../middlewares/uploadMiddleware");

const router = express.Router();

/**
 * @openapi
 * /api/rider/apply:
 *   post:
 *     tags:
 *       - Rider
 *     summary: Apply as rider
 *     description: Public endpoint for submitting a rider application
 *     responses:
 *       201:
 *         description: Rider application submitted successfully
 */
router.post(
  "/apply",
  RiderController.apply
);

/**
 * @openapi
 * /api/rider/me:
 *   get:
 *     tags:
 *       - Rider
 *     summary: Get my rider profile
 *     description: Returns the authenticated rider profile
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Rider profile fetched successfully
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/me",
  authMiddleware,
  RiderController.getMyRiderProfile
);

/**
 * @openapi
 * /api/rider/me:
 *   put:
 *     tags:
 *       - Rider
 *     summary: Update my rider profile
 *     description: Updates the authenticated rider profile
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Rider profile updated successfully
 *       401:
 *         description: Unauthorized
 */
router.put(
  "/me",
  authMiddleware,
  RiderController.updateMyProfile
);

/**
 * @openapi
 * /api/rider/submit:
 *   patch:
 *     tags:
 *       - Rider
 *     summary: Submit rider application
 *     description: Submits the authenticated rider application for review
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Rider application submitted successfully
 *       401:
 *         description: Unauthorized
 */
router.patch(
  "/submit",
  authMiddleware,
  RiderController.submitApplication
);

/**
 * @openapi
 * /api/rider/documents:
 *   post:
 *     tags:
 *       - Rider Documents
 *     summary: Upload rider document
 *     description: Uploads a document for the authenticated rider
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Document uploaded successfully
 */
router.post(
  "/documents",
  authMiddleware,
  upload.single("file"),
  RiderController.uploadDocument
);

/**
 * @openapi
 * /api/rider/documents:
 *   get:
 *     tags:
 *       - Rider Documents
 *     summary: Get rider documents
 *     description: Returns all documents uploaded by the authenticated rider
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Documents fetched successfully
 */
router.get(
  "/documents",
  authMiddleware,
  RiderController.getDocuments
);

/**
 * @openapi
 * /api/rider/documents/{id}:
 *   put:
 *     tags:
 *       - Rider Documents
 *     summary: Update rider document
 *     description: Updates an uploaded rider document
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Document updated successfully
 */
router.put(
  "/documents/:id",
  authMiddleware,
  upload.single("file"),
  RiderController.updateDocument
);

/**
 * @openapi
 * /api/rider/documents/{id}:
 *   delete:
 *     tags:
 *       - Rider Documents
 *     summary: Delete rider document
 *     description: Deletes a rider document
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Document deleted successfully
 */
router.delete(
  "/documents/:id",
  authMiddleware,
  RiderController.deleteDocument
);

/**
 * @openapi
 * /api/rider/work-experiences:
 *   post:
 *     tags:
 *       - Rider Work Experiences
 *     summary: Create work experience
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Work experience created successfully
 */
router.post(
  "/work-experiences",
  authMiddleware,
  RiderController.createWorkExperience
);

/**
 * @openapi
 * /api/rider/work-experiences:
 *   get:
 *     tags:
 *       - Rider Work Experiences
 *     summary: Get work experiences
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Work experiences fetched successfully
 */
router.get(
  "/work-experiences",
  authMiddleware,
  RiderController.getWorkExperiences
);

/**
 * @openapi
 * /api/rider/work-experiences/{id}:
 *   put:
 *     tags:
 *       - Rider Work Experiences
 *     summary: Update work experience
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Work experience updated successfully
 */
router.put(
  "/work-experiences/:id",
  authMiddleware,
  RiderController.updateWorkExperience
);

/**
 * @openapi
 * /api/rider/work-experiences/{id}:
 *   delete:
 *     tags:
 *       - Rider Work Experiences
 *     summary: Delete work experience
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Work experience deleted successfully
 */
router.delete(
  "/work-experiences/:id",
  authMiddleware,
  RiderController.deleteWorkExperience
);

/**
 * @openapi
 * /api/rider/guarantors:
 *   post:
 *     tags:
 *       - Rider Guarantors
 *     summary: Create guarantor
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Guarantor created successfully
 */
router.post(
  "/guarantors",
  authMiddleware,
  RiderController.createGuarantor
);

/**
 * @openapi
 * /api/rider/guarantors:
 *   get:
 *     tags:
 *       - Rider Guarantors
 *     summary: Get guarantors
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Guarantors fetched successfully
 */
router.get(
  "/guarantors",
  authMiddleware,
  RiderController.getGuarantors
);

/**
 * @openapi
 * /api/rider/guarantors/{id}:
 *   put:
 *     tags:
 *       - Rider Guarantors
 *     summary: Update guarantor
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Guarantor updated successfully
 */
router.put(
  "/guarantors/:id",
  authMiddleware,
  RiderController.updateGuarantor
);

/**
 * @openapi
 * /api/rider/guarantors/{id}:
 *   delete:
 *     tags:
 *       - Rider Guarantors
 *     summary: Delete guarantor
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Guarantor deleted successfully
 */
router.delete(
  "/guarantors/:id",
  authMiddleware,
  RiderController.deleteGuarantor
);

/**
 * @openapi
 * /api/rider/next-of-kin:
 *   post:
 *     tags:
 *       - Rider Next Of Kin
 *     summary: Create next of kin
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Next of kin created successfully
 */
router.post(
  "/next-of-kin",
  authMiddleware,
  RiderController.createNextOfKin
);

/**
 * @openapi
 * /api/rider/next-of-kin:
 *   get:
 *     tags:
 *       - Rider Next Of Kin
 *     summary: Get next of kin
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Next of kin fetched successfully
 */
router.get(
  "/next-of-kin",
  authMiddleware,
  RiderController.getNextOfKin
);

/**
 * @openapi
 * /api/rider/next-of-kin:
 *   put:
 *     tags:
 *       - Rider Next Of Kin
 *     summary: Update next of kin
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Next of kin updated successfully
 */
router.put(
  "/next-of-kin",
  authMiddleware,
  RiderController.updateNextOfKin
);

/**
 * @openapi
 * /api/rider/next-of-kin:
 *   delete:
 *     tags:
 *       - Rider Next Of Kin
 *     summary: Delete next of kin
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Next of kin deleted successfully
 */
router.delete(
  "/next-of-kin",
  authMiddleware,
  RiderController.deleteNextOfKin
);

/**
 * @openapi
 * /api/rider/medical-info:
 *   post:
 *     tags:
 *       - Rider Medical Info
 *     summary: Create medical info
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Medical info created successfully
 */
router.post(
  "/medical-info",
  authMiddleware,
  RiderController.createMedicalInfo
);

/**
 * @openapi
 * /api/rider/medical-info:
 *   get:
 *     tags:
 *       - Rider Medical Info
 *     summary: Get medical info
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Medical info fetched successfully
 */
router.get(
  "/medical-info",
  authMiddleware,
  RiderController.getMedicalInfo
);

/**
 * @openapi
 * /api/rider/medical-info:
 *   put:
 *     tags:
 *       - Rider Medical Info
 *     summary: Update medical info
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Medical info updated successfully
 */
router.put(
  "/medical-info",
  authMiddleware,
  RiderController.updateMedicalInfo
);

/**
 * @openapi
 * /api/rider/medical-info:
 *   delete:
 *     tags:
 *       - Rider Medical Info
 *     summary: Delete medical info
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Medical info deleted successfully
 */
router.delete(
  "/medical-info",
  authMiddleware,
  RiderController.deleteMedicalInfo
);

/**
 * @openapi
 * /api/rider/criminal-declaration:
 *   post:
 *     tags:
 *       - Rider Criminal Declaration
 *     summary: Create criminal declaration
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Criminal declaration created successfully
 */
router.post(
  "/criminal-declaration",
  authMiddleware,
  RiderController.createCriminalDeclaration
);

/**
 * @openapi
 * /api/rider/criminal-declaration:
 *   get:
 *     tags:
 *       - Rider Criminal Declaration
 *     summary: Get criminal declaration
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Criminal declaration fetched successfully
 */
router.get(
  "/criminal-declaration",
  authMiddleware,
  RiderController.getCriminalDeclaration
);

/**
 * @openapi
 * /api/rider/criminal-declaration:
 *   put:
 *     tags:
 *       - Rider Criminal Declaration
 *     summary: Update criminal declaration
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Criminal declaration updated successfully
 */
router.put(
  "/criminal-declaration",
  authMiddleware,
  RiderController.updateCriminalDeclaration
);

/**
 * @openapi
 * /api/rider/criminal-declaration:
 *   delete:
 *     tags:
 *       - Rider Criminal Declaration
 *     summary: Delete criminal declaration
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Criminal declaration deleted successfully
 */
router.delete(
  "/criminal-declaration",
  authMiddleware,
  RiderController.deleteCriminalDeclaration
);

/**
 * @openapi
 * /api/rider/financial-info:
 *   post:
 *     tags:
 *       - Rider Financial Info
 *     summary: Create financial info
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Financial info created successfully
 */
router.post(
  "/financial-info",
  authMiddleware,
  RiderController.createFinancialInfo
);

/**
 * @openapi
 * /api/rider/financial-info:
 *   get:
 *     tags:
 *       - Rider Financial Info
 *     summary: Get financial info
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Financial info fetched successfully
 */
router.get(
  "/financial-info",
  authMiddleware,
  RiderController.getFinancialInfo
);

/**
 * @openapi
 * /api/rider/financial-info:
 *   put:
 *     tags:
 *       - Rider Financial Info
 *     summary: Update financial info
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Financial info updated successfully
 */
router.put(
  "/financial-info",
  authMiddleware,
  RiderController.updateFinancialInfo
);

/**
 * @openapi
 * /api/rider/financial-info:
 *   delete:
 *     tags:
 *       - Rider Financial Info
 *     summary: Delete financial info
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Financial info deleted successfully
 */
router.delete(
  "/financial-info",
  authMiddleware,
  RiderController.deleteFinancialInfo
);

/**
 * @openapi
 * /api/rider/screening-answers:
 *   post:
 *     tags:
 *       - Rider Screening Answers
 *     summary: Create screening answers
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Screening answers created successfully
 */
router.post(
  "/screening-answers",
  authMiddleware,
  RiderController.createScreeningAnswers
);

/**
 * @openapi
 * /api/rider/screening-answers:
 *   get:
 *     tags:
 *       - Rider Screening Answers
 *     summary: Get screening answers
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Screening answers fetched successfully
 */
router.get(
  "/screening-answers",
  authMiddleware,
  RiderController.getScreeningAnswers
);

/**
 * @openapi
 * /api/rider/screening-answers:
 *   put:
 *     tags:
 *       - Rider Screening Answers
 *     summary: Update screening answers
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Screening answers updated successfully
 */
router.put(
  "/screening-answers",
  authMiddleware,
  RiderController.updateScreeningAnswers
);

/**
 * @openapi
 * /api/rider/screening-answers:
 *   delete:
 *     tags:
 *       - Rider Screening Answers
 *     summary: Delete screening answers
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Screening answers deleted successfully
 */
router.delete(
  "/screening-answers",
  authMiddleware,
  RiderController.deleteScreeningAnswers
);

/**
 * @openapi
 * /api/rider/passport-photo:
 *   patch:
 *     tags:
 *       - Rider
 *     summary: Update passport photo
 *     description: Uploads or updates the authenticated rider passport photo
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Passport photo updated successfully
 */
router.patch(
  "/passport-photo",
  authMiddleware,
  upload.single("file"),
  RiderController.updatePassportPhoto
);

/**
 * @openapi
 * /api/rider/preview:
 *   get:
 *     tags:
 *       - Rider
 *     summary: Preview rider application
 *     description: Returns a complete preview of the authenticated rider application
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Rider application preview fetched successfully
 */
router.get(
  "/preview",
  authMiddleware,
  RiderController.previewApplication
);

/**
 * @openapi
 * /api/rider/interview-schedules:
 *   get:
 *     tags:
 *       - Rider
 *     summary: Get my interview schedules
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Interview schedules fetched successfully
 */
router.get(
  "/interview-schedules",
  authMiddleware,
  RiderController.getMyInterviews
);

/**
 * @openapi
 * /api/rider/notifications:
 *   get:
 *     tags:
 *       - Rider
 *     summary: Get my notifications
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Notifications fetched successfully
 */
router.get(
  "/notifications",
  authMiddleware,
  RiderController.getNotifications
);

/**
 * @openapi
 * /api/rider/notifications/{id}/read:
 *   patch:
 *     tags:
 *       - Rider
 *     summary: Mark notification as read
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Notification marked as read successfully
 */
router.patch(
  "/notifications/:id/read",
  authMiddleware,
  RiderController.markNotificationAsRead
);

/**
 * @openapi
 * /api/rider/admin/applications:
 *   get:
 *     tags:
 *       - Rider Admin
 *     summary: Get admin rider applications
 *     description: Returns rider applications for authorized admin roles
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Applications fetched successfully
 *       403:
 *         description: Forbidden
 */
router.get(
  "/admin/applications",
  authMiddleware,
  roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
  RiderController.getAdminApplications
);

/**
 * @openapi
 * /api/rider/admin/applications-table:
 *   get:
 *     tags:
 *       - Rider Admin
 *     summary: Get admin rider applications table
 *     description: Returns rider applications formatted for admin table view
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Applications table fetched successfully
 */
router.get(
  "/admin/applications-table",
  authMiddleware,
  roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
  RiderController.getAdminApplicationsTable
);

/**
 * @openapi
 * /api/rider/admin/applications/{id}:
 *   get:
 *     tags:
 *       - Rider Admin
 *     summary: Get admin rider application by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Application fetched successfully
 */
router.get(
  "/admin/applications/:id",
  authMiddleware,
  roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
  RiderController.getAdminApplicationById
);

/**
 * @openapi
 * /api/rider/admin/applications/{id}/status:
 *   patch:
 *     tags:
 *       - Rider Admin
 *     summary: Update rider application status
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Application status updated successfully
 */
router.patch(
  "/admin/applications/:id/status",
  authMiddleware,
  roleMiddleware("HR/Admin", "Operations Manager"),
  RiderController.updateAdminApplicationStatus
);

/**
 * @openapi
 * /api/rider/admin/applications/{id}/interview-schedule:
 *   post:
 *     tags:
 *       - Rider Admin Interview Schedule
 *     summary: Create interview schedule
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       201:
 *         description: Interview schedule created successfully
 */
router.post(
  "/admin/applications/:id/interview-schedule",
  authMiddleware,
  roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
  RiderController.createInterviewSchedule
);

/**
 * @openapi
 * /api/rider/admin/applications/{id}/interview-schedule:
 *   get:
 *     tags:
 *       - Rider Admin Interview Schedule
 *     summary: Get interview schedules
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Interview schedules fetched successfully
 */
router.get(
  "/admin/applications/:id/interview-schedule",
  authMiddleware,
  roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
  RiderController.getInterviewSchedules
);

/**
 * @openapi
 * /api/rider/admin/interview-schedule/{id}:
 *   put:
 *     tags:
 *       - Rider Admin Interview Schedule
 *     summary: Update interview schedule
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Interview schedule updated successfully
 */
router.put(
  "/admin/interview-schedule/:id",
  authMiddleware,
  roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
  RiderController.updateInterviewSchedule
);

/**
 * @openapi
 * /api/rider/admin/interview-schedule/{id}:
 *   delete:
 *     tags:
 *       - Rider Admin Interview Schedule
 *     summary: Delete interview schedule
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Interview schedule deleted successfully
 */
router.delete(
  "/admin/interview-schedule/:id",
  authMiddleware,
  roleMiddleware("HR/Admin", "Operations Manager"),
  RiderController.deleteInterviewSchedule
);

/**
 * @openapi
 * /api/rider/admin/applications/{id}/interview-assessment:
 *   post:
 *     tags:
 *       - Rider Admin Interview Assessment
 *     summary: Create interview assessment
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       201:
 *         description: Interview assessment created successfully
 */
router.post(
  "/admin/applications/:id/interview-assessment",
  authMiddleware,
  roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
  RiderController.createInterviewAssessment
);

/**
 * @openapi
 * /api/rider/admin/applications/{id}/interview-assessment:
 *   get:
 *     tags:
 *       - Rider Admin Interview Assessment
 *     summary: Get interview assessments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Interview assessments fetched successfully
 */
router.get(
  "/admin/applications/:id/interview-assessment",
  authMiddleware,
  roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
  RiderController.getInterviewAssessments
);

/**
 * @openapi
 * /api/rider/admin/interview-assessment/{id}:
 *   put:
 *     tags:
 *       - Rider Admin Interview Assessment
 *     summary: Update interview assessment
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Interview assessment updated successfully
 */
router.put(
  "/admin/interview-assessment/:id",
  authMiddleware,
  roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
  RiderController.updateInterviewAssessment
);

/**
 * @openapi
 * /api/rider/admin/interview-assessment/{id}:
 *   delete:
 *     tags:
 *       - Rider Admin Interview Assessment
 *     summary: Delete interview assessment
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Interview assessment deleted successfully
 */
router.delete(
  "/admin/interview-assessment/:id",
  authMiddleware,
  roleMiddleware("HR/Admin", "Operations Manager"),
  RiderController.deleteInterviewAssessment
);

/**
 * @openapi
 * /api/rider/admin/applications/{id}/blacklist:
 *   post:
 *     tags:
 *       - Rider Admin Blacklist
 *     summary: Blacklist rider application
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       201:
 *         description: Rider blacklisted successfully
 */
router.post(
  "/admin/applications/:id/blacklist",
  authMiddleware,
  roleMiddleware("HR/Admin", "Operations Manager"),
  RiderController.createBlacklist
);

/**
 * @openapi
 * /api/rider/admin/blacklist:
 *   get:
 *     tags:
 *       - Rider Admin Blacklist
 *     summary: Get blacklist
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Blacklist fetched successfully
 */
router.get(
  "/admin/blacklist",
  authMiddleware,
  roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
  RiderController.getBlacklist
);

/**
 * @openapi
 * /api/rider/admin/applications/{id}/status-history:
 *   get:
 *     tags:
 *       - Rider Admin Status History
 *     summary: Get rider application status history
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Status history fetched successfully
 */
router.get(
  "/admin/applications/:id/status-history",
  authMiddleware,
  roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
  RiderController.getStatusHistory
);

/**
 * @openapi
 * /api/riders/view-document:
 *   get:
 *     tags:
 *       - Rider
 *     summary: View document
 *     description: Returns a presigned URL to view a document by its file key
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: fileKey
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Document URL generated successfully
 */
router.get(
  "/view-document",
  authMiddleware,
  RiderController.viewDocument
);

module.exports = router;























// const express = require("express");
// const RiderController = require("../../controllers/rider/RiderController");
// const authMiddleware = require("../../middlewares/authMiddleware");
// const roleMiddleware = require("../../middlewares/roleMiddleware");
// const upload = require("../../middlewares/uploadMiddleware");

// const router = express.Router();

// // PUBLIC APPLY AS RIDER
// router.post(
//   "/apply",
//   RiderController.apply
// );

// // RIDER MAIN PROFILE
// router.get(
//   "/me",
//   authMiddleware,
//   RiderController.getMyRiderProfile
// );

// router.put(
//   "/me",
//   authMiddleware,
//   RiderController.updateMyProfile
// );

// router.patch(
//   "/submit",
//   authMiddleware,
//   RiderController.submitApplication
// );

// // RIDER DOCUMENTS
// router.post(
//   "/documents",
//   authMiddleware,
//   upload.single("file"),
//   RiderController.uploadDocument
// );

// router.get(
//   "/documents",
//   authMiddleware,
//   RiderController.getDocuments
// );

// router.put(
//   "/documents/:id",
//   authMiddleware,
//   upload.single("file"),
//   RiderController.updateDocument
// );

// router.delete(
//   "/documents/:id",
//   authMiddleware,
//   RiderController.deleteDocument
// );

// // WORK EXPERIENCES
// router.post(
//   "/work-experiences",
//   authMiddleware,
//   RiderController.createWorkExperience
// );

// router.get(
//   "/work-experiences",
//   authMiddleware,
//   RiderController.getWorkExperiences
// );

// router.put(
//   "/work-experiences/:id",
//   authMiddleware,
//   RiderController.updateWorkExperience
// );

// router.delete(
//   "/work-experiences/:id",
//   authMiddleware,
//   RiderController.deleteWorkExperience
// );

// // GUARANTORS
// router.post(
//   "/guarantors",
//   authMiddleware,
//   RiderController.createGuarantor
// );

// router.get(
//   "/guarantors",
//   authMiddleware,
//   RiderController.getGuarantors
// );

// router.put(
//   "/guarantors/:id",
//   authMiddleware,
//   RiderController.updateGuarantor
// );

// router.delete(
//   "/guarantors/:id",
//   authMiddleware,
//   RiderController.deleteGuarantor
// );

// // NEXT OF KIN
// router.post(
//   "/next-of-kin",
//   authMiddleware,
//   RiderController.createNextOfKin
// );

// router.get(
//   "/next-of-kin",
//   authMiddleware,
//   RiderController.getNextOfKin
// );

// router.put(
//   "/next-of-kin",
//   authMiddleware,
//   RiderController.updateNextOfKin
// );

// router.delete(
//   "/next-of-kin",
//   authMiddleware,
//   RiderController.deleteNextOfKin
// );

// // MEDICAL INFO
// router.post(
//   "/medical-info",
//   authMiddleware,
//   RiderController.createMedicalInfo
// );

// router.get(
//   "/medical-info",
//   authMiddleware,
//   RiderController.getMedicalInfo
// );

// router.put(
//   "/medical-info",
//   authMiddleware,
//   RiderController.updateMedicalInfo
// );

// router.delete(
//   "/medical-info",
//   authMiddleware,
//   RiderController.deleteMedicalInfo
// );

// // CRIMINAL DECLARATION
// router.post(
//   "/criminal-declaration",
//   authMiddleware,
//   RiderController.createCriminalDeclaration
// );

// router.get(
//   "/criminal-declaration",
//   authMiddleware,
//   RiderController.getCriminalDeclaration
// );

// router.put(
//   "/criminal-declaration",
//   authMiddleware,
//   RiderController.updateCriminalDeclaration
// );

// router.delete(
//   "/criminal-declaration",
//   authMiddleware,
//   RiderController.deleteCriminalDeclaration
// );

// // FINANCIAL INFO
// router.post(
//   "/financial-info",
//   authMiddleware,
//   RiderController.createFinancialInfo
// );

// router.get(
//   "/financial-info",
//   authMiddleware,
//   RiderController.getFinancialInfo
// );

// router.put(
//   "/financial-info",
//   authMiddleware,
//   RiderController.updateFinancialInfo
// );

// router.delete(
//   "/financial-info",
//   authMiddleware,
//   RiderController.deleteFinancialInfo
// );

// // SCREENING ANSWERS
// router.post(
//   "/screening-answers",
//   authMiddleware,
//   RiderController.createScreeningAnswers
// );

// router.get(
//   "/screening-answers",
//   authMiddleware,
//   RiderController.getScreeningAnswers
// );

// router.put(
//   "/screening-answers",
//   authMiddleware,
//   RiderController.updateScreeningAnswers
// );

// router.delete(
//   "/screening-answers",
//   authMiddleware,
//   RiderController.deleteScreeningAnswers
// );


// router.patch(
//   "/passport-photo",
//   authMiddleware,
//   upload.single("file"),
//   RiderController.updatePassportPhoto
// );

// router.get(
//   "/preview",
//   authMiddleware,
//   RiderController.previewApplication
// );

// // ADMIN APPLICATIONS
// router.get(
//   "/admin/applications",
//   authMiddleware,
//   roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
//   RiderController.getAdminApplications
// );

// router.get(
//   "/admin/applications-table",
//   authMiddleware,
//   roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
//   RiderController.getAdminApplicationsTable
// );

// router.get(
//   "/admin/applications/:id",
//   authMiddleware,
//   roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
//   RiderController.getAdminApplicationById
// );

// router.patch(
//   "/admin/applications/:id/status",
//   authMiddleware,
//   roleMiddleware("HR/Admin", "Operations Manager"),
//   RiderController.updateAdminApplicationStatus
// );

// // ADMIN INTERVIEW SCHEDULE
// router.post(
//   "/admin/applications/:id/interview-schedule",
//   authMiddleware,
//   roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
//   RiderController.createInterviewSchedule
// );

// router.get(
//   "/admin/applications/:id/interview-schedule",
//   authMiddleware,
//   roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
//   RiderController.getInterviewSchedules
// );

// router.put(
//   "/admin/interview-schedule/:id",
//   authMiddleware,
//   roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
//   RiderController.updateInterviewSchedule
// );

// router.delete(
//   "/admin/interview-schedule/:id",
//   authMiddleware,
//   roleMiddleware("HR/Admin", "Operations Manager"),
//   RiderController.deleteInterviewSchedule
// );

// // ADMIN INTERVIEW ASSESSMENT
// router.post(
//   "/admin/applications/:id/interview-assessment",
//   authMiddleware,
//   roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
//   RiderController.createInterviewAssessment
// );

// router.get(
//   "/admin/applications/:id/interview-assessment",
//   authMiddleware,
//   roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
//   RiderController.getInterviewAssessments
// );

// router.put(
//   "/admin/interview-assessment/:id",
//   authMiddleware,
//   roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
//   RiderController.updateInterviewAssessment
// );

// router.delete(
//   "/admin/interview-assessment/:id",
//   authMiddleware,
//   roleMiddleware("HR/Admin", "Operations Manager"),
//   RiderController.deleteInterviewAssessment
// );

// // ADMIN BLACKLIST
// router.post(
//   "/admin/applications/:id/blacklist",
//   authMiddleware,
//   roleMiddleware("HR/Admin", "Operations Manager"),
//   RiderController.createBlacklist
// );

// router.get(
//   "/admin/blacklist",
//   authMiddleware,
//   roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
//   RiderController.getBlacklist
// );

// // ADMIN STATUS HISTORY
// router.get(
//   "/admin/applications/:id/status-history",
//   authMiddleware,
//   roleMiddleware("HR/Admin", "Operations Manager", "Interview Officer"),
//   RiderController.getStatusHistory
// );

// module.exports = router;