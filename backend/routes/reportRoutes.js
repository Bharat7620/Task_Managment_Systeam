const express = require("express");
const router = express.Router();

const { getTaskReport } = require("../controller/reportController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get("/", authMiddleware, roleMiddleware(["admin"]), getTaskReport);

module.exports = router;