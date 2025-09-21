const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");

const analyzeImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image uploaded" });
    }

    const { plantType } = req.body;
    const imagePath = req.file.path;

    const formData = new FormData();
    formData.append("file", fs.createReadStream(imagePath));
    formData.append("plant_type", plantType);

    const response = await axios.post(
      "http://localhost:8000/predict", // FastAPI ML service
      formData,
      { headers: formData.getHeaders() }
    );

    res.json(response.data);
  } catch (err) {
    console.error("Error in analyzeImage:", err.message);
    res.status(500).json({ error: "Failed to analyze image" });
  }
};

module.exports = { analyzeImage };
