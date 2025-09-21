const express = require("express");
const multer = require("multer");
const { analyzeImage } = require("../controllers/diseaseController");

const router = express.Router();

// Multer setup
const upload = multer({ dest: "uploads/" });

// Route
router.post("/analyze", upload.single("file"), analyzeImage);

module.exports = router;
