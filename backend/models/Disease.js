const mongoose = require('mongoose');

const DiseaseSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  imagePath: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  plantType: {
    type: String,
    required: true,
    enum: ['tomato', 'potato', 'corn', 'wheat', 'rice', 'pepper', 'cucumber', 'apple', 'grape', 'strawberry']
  },
  detectionResults: [{
    diseaseName: {
      type: String,
      required: true
    },
    confidence: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },
    severity: {
      type: String,
      enum: ['low', 'moderate', 'high', 'severe'],
      required: true
    },
    symptoms: [String],
    treatment: {
      immediate: [String],
      preventive: [String],
      organic: [String],
      chemical: [String]
    },
    riskFactors: [String]
  }],
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      default: [0, 0]
    },
    address: String
  },
  weatherConditions: {
    temperature: Number,
    humidity: Number,
    rainfall: String,
    season: String
  },
  status: {
    type: String,
    enum: ['detected', 'confirmed', 'treated', 'resolved'],
    default: 'detected'
  },
  notes: String,
  isPublic: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Create index for geospatial queries
DiseaseSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Disease', DiseaseSchema);
