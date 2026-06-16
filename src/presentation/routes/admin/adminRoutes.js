const express = require("express");
const AdminSystemController = require("../../controllers/admin/AdminSystemController");
const authMiddleware = require("../../middlewares/authMiddleware");
const roleMiddleware = require("../../middlewares/roleMiddleware");

const router = express.Router();

router.get(
  "/system/users",
  authMiddleware,
  roleMiddleware("HR/Admin", "Super Admin"),
  AdminSystemController.getUsers
);

router.get(
  "/system/audit-logs",
  authMiddleware,
  roleMiddleware("HR/Admin", "Super Admin"),
  AdminSystemController.getAuditLogs
);

router.get(
  "/system/roles",
  authMiddleware,
  roleMiddleware("HR/Admin", "Super Admin"),
  AdminSystemController.getRoles
);

router.patch(
  "/system/users/:id",
  authMiddleware,
  roleMiddleware("HR/Admin", "Super Admin"),
  AdminSystemController.updateUser
);

module.exports = router;
