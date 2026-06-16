const getUsersByAdmin = require("../../../application/use-cases/admin/GetUsersByAdmin");
const getAuditLogsByAdmin = require("../../../application/use-cases/admin/GetAuditLogsByAdmin");
const getRolesByAdmin = require("../../../application/use-cases/admin/GetRolesByAdmin");
const updateUserByAdmin = require("../../../application/use-cases/admin/UpdateUserByAdmin");
const { successResponse } = require("../../../shared/responses/apiResponse");

const getUsers = async (req, res, next) => {
  try {
    const result = await getUsersByAdmin();
    return successResponse(res, "Users fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

const getAuditLogs = async (req, res, next) => {
  try {
    const result = await getAuditLogsByAdmin();
    return successResponse(res, "Audit logs fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

const getRoles = async (req, res, next) => {
  try {
    const result = await getRolesByAdmin();
    return successResponse(res, "Roles fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const result = await updateUserByAdmin(req.params.id, req.user.id, req.body);
    return successResponse(res, "User updated successfully", result);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUsers,
  getAuditLogs,
  getRoles,
  updateUser,
};
