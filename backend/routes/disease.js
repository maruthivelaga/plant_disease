const express = require("express");
const multer = require("multer");
const { analyzeImage, getHistory, getDashboardStats } = require("../controllers/diseaseController");

const router = express.Router();

// Multer setup
const upload = multer({ dest: "uploads/" });

// Routes
router.post("/analyze", upload.single("image"), analyzeImage);
router.get("/history", getHistory);
router.get("/dashboard-stats", getDashboardStats);

module.exports = router;
