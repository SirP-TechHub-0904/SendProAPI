const express = require("express");

const authRoutes = require("./auth/authRoutes");
const riderRoutes = require("./rider/riderRoutes");
const adminRoutes = require("./admin/adminRoutes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/riders", riderRoutes);
router.use("/admin", adminRoutes);

module.exports = router;