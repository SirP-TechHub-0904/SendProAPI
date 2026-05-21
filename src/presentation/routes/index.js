const express = require("express");

const authRoutes = require("./auth/authRoutes");
const riderRoutes = require("./rider/riderRoutes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/riders", riderRoutes);

module.exports = router;