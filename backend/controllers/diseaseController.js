const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const Disease = require("../models/Disease");

const analyzeImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image uploaded" });
    }

    // Accept both plantType and plant_type from frontend for flexibility
    const plantType = req.body.plantType || req.body.plant_type;
    if (!plantType) {
      return res.status(400).json({ error: "No plant type provided" });
    }

    const imagePath = req.file.path;

    // Log what is being sent to ML service
    console.log("Sending to ML service:", { file: imagePath, plant_type: plantType });

    const formData = new FormData();
    formData.append("file", fs.createReadStream(imagePath)); // FastAPI expects 'file'
    formData.append("plant_type", plantType);

    try {
      const response = await axios.post(
        "http://localhost:8000/predict",
        formData,
        { headers: formData.getHeaders() }
      );
      // Save detection to DB
      try {
        const diseaseDoc = new Disease({
          user: req.user?._id || req.user?.id || null,
          imagePath,
          imageUrl: `/uploads/${req.file.filename}`,
          plantType,
          detectionResults: [
            {
              diseaseName: response.data.best_prediction?.class || "Unknown",
              confidence: Math.round(response.data.best_prediction?.confidence * 100) || 0,
              severity: response.data.best_prediction?.confidence > 0.8 ? "high" : 
                       response.data.best_prediction?.confidence > 0.6 ? "moderate" : "low",
            }
          ],
          notes: req.body.notes || "",
          status: "detected"
        });
        await diseaseDoc.save();
        console.log("Detection saved to DB successfully");
      } catch (dbErr) {
        console.error("Error saving detection to DB:", dbErr);
      }
      res.json(response.data);
    } catch (mlErr) {
      console.error("ML service error:", mlErr.message);
      res.status(500).json({ error: "ML service failed", details: mlErr.message });
    }
  } catch (err) {
    console.error("Error in analyzeImage:", err.message);
    res.status(500).json({ error: "Failed to analyze image" });
  }
};

// Get detection history
const getHistory = async (req, res) => {
  try {
    const { page = 1, limit = 10, plantType, status, startDate, endDate } = req.query;
    
    const query = {};
    if (req.user) query.user = req.user._id;
    if (plantType) query.plantType = plantType;
    if (status) query.status = status;
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const skip = (page - 1) * limit;
    const detections = await Disease.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('user', 'username email');

    const total = await Disease.countDocuments(query);

    res.json({
      detections,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Error getting history:', error);
    res.status(500).json({ error: 'Failed to get history' });
  }
};

// Get dashboard stats
const getDashboardStats = async (req, res) => {
  try {
    const query = req.user ? { user: req.user._id } : {};
    
    const totalScans = await Disease.countDocuments(query);
    const healthyPlants = await Disease.countDocuments({
      ...query,
      'detectionResults.diseaseName': { $regex: 'healthy', $options: 'i' }
    });
    const diseased = totalScans - healthyPlants;
    const recentScans = await Disease.countDocuments({
      ...query,
      createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
    });

    res.json({
      totalScans,
      healthyPlants,
      diseased,
      recentScans
    });
  } catch (error) {
    console.error('Error getting dashboard stats:', error);
    res.status(500).json({ error: 'Failed to get stats' });
  }
};

module.exports = { analyzeImage, getHistory, getDashboardStats };
