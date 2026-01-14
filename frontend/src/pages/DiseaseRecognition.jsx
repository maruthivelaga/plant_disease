// src/pages/DiseaseRecognition.jsx
import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';
import axios from 'axios';
import { diseaseData } from '../components/disease'; // optional fallback
import { PLANT_TYPES } from '../utils/constants';
import { LoadingOverlay } from '../components/common/Loading';
import TreeBackground from '../components/animations/TreeBackground';
import { validateFile, formatConfidence, getSeverityBadgeClass } from '../utils/helpers';

const DiseaseRecognition = ({ user }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [plantType, setPlantType] = useState('');
  const [notes, setNotes] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  // Dropzone logic
  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;
    const validation = validateFile(file);
    if (!validation.isValid) {
      toast.error(validation.error);
      return;
    }
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setAnalysisResult(null);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.gif'] },
    multiple: false,
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  // Call backend Express API
  const handleAnalyze = async () => {
    if (!selectedFile) return toast.error('Please select an image first');
    if (!plantType) return toast.error('Please select a plant type');

    setIsAnalyzing(true);
    const formData = new FormData();
    formData.append('image', selectedFile); // Express expects 'image'
    formData.append('plantType', plantType); // Express expects 'plantType'
    if (notes) formData.append('notes', notes);

    try {
      // Call Express backend, which proxies to FastAPI
      const response = await axios.post('http://localhost:5000/api/disease/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      // The backend returns ML predictions in response.data
      if (response.data?.best_prediction || response.data?.top_3_predictions) {
        setAnalysisResult(response.data);
        toast.success('Analysis completed successfully!');
      } else {
        toast.error('No results returned from server');
      }
    } catch (err) {
      console.error('Backend error:', err);
      toast.error('Analysis failed. Please check backend.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleNewScan = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setPlantType('');
    setNotes('');
    setAnalysisResult(null);
  };

  return (
    <div className="page-container relative">
      <TreeBackground />

      <div className="content-container relative z-10">
        <div className="text-center mb-8 animate-slideInDown">
          <h1 className="section-title">🔍 Plant Disease Recognition</h1>
          <p className="text-lg text-emerald-700 max-w-2xl mx-auto">
            Upload a photo of your plant to get instant AI-powered disease detection and treatment recommendations.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <div className="card animate-slideInLeft">
              <h2 className="text-xl font-semibold text-emerald-600 mb-4 flex items-center">
                <span className="mr-2">📸</span> Upload Plant Image
              </h2>

              {/* Dropzone */}
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
                  isDragActive
                    ? 'border-emerald-400 bg-emerald-50'
                    : selectedFile
                    ? 'border-green-400 bg-green-50'
                    : 'border-gray-300 hover:border-emerald-400 hover:bg-emerald-50'
                }`}
              >
                <input {...getInputProps()} />
                {previewUrl ? (
                  <div className="space-y-4">
                    <img src={previewUrl} alt="Preview" className="max-w-full max-h-48 mx-auto rounded-lg shadow-md" />
                    <p className="text-sm text-green-600 font-medium">✅ {selectedFile.name}</p>
                  </div>
                ) : isDragActive ? (
                  <p className="text-emerald-600">Drop the image here...</p>
                ) : (
                  <p className="text-emerald-600">Drag & drop or click to upload</p>
                )}
              </div>

              {/* Plant Type */}
              <div>
                <label className="form-label">Plant Type</label>
                <select
                  value={plantType}
                  onChange={(e) => setPlantType(e.target.value)}
                  className="form-input"
                  required
                >
                  <option value="">Select plant type...</option>
                  {PLANT_TYPES.map((plant) => (
                    <option key={plant.value} value={plant.value}>
                      {plant.emoji} {plant.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Notes */}
              <div>
                <label className="form-label">Additional Notes (Optional)</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="form-input h-24 resize-none"
                  placeholder="Describe any symptoms..."
                />
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4">
                <button
                  onClick={handleAnalyze}
                  disabled={!selectedFile || !plantType || isAnalyzing}
                  className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isAnalyzing ? 'Analyzing...' : 'Analyze Image'}
                </button>
                {(selectedFile || analysisResult) && (
                  <button onClick={handleNewScan} className="btn-outline">New Scan</button>
                )}
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            <LoadingOverlay isLoading={isAnalyzing}>
              {analysisResult ? (
                <div className="card animate-slideInRight">
                  <h2 className="text-xl font-semibold text-emerald-600 mb-6 flex items-center">
                    <span className="mr-2">📋</span> Analysis Results
                  </h2>
                  {/* Show best prediction */}
                  <div className="bg-emerald-50 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold text-emerald-700">{analysisResult.best_prediction?.class}</h3>
                      <span className="text-sm font-medium text-emerald-600">{formatConfidence(analysisResult.best_prediction?.confidence)} confident</span>
                    </div>
                  </div>
                  {/* Show top 3 predictions */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-emerald-700">Top 3 Predictions</h4>
                    {analysisResult.top_3_predictions?.map((pred, idx) => (
                      <div key={idx} className="bg-green-50 rounded-lg p-2 flex justify-between items-center">
                        <span>{pred.class}</span>
                        <span className="text-sm text-emerald-600">{formatConfidence(pred.confidence)} confident</span>
                      </div>
                    ))}
                  </div>
                  {/* Optionally show full probabilities for debugging */}
                  {Array.isArray(analysisResult.probabilities) && (
                    <div className="mt-4">
                      <h4 className="font-semibold text-gray-700">All Class Probabilities</h4>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {analysisResult.probabilities.map((prob, idx) => (
                          <div key={idx} className="bg-gray-100 rounded p-1 flex justify-between">
                            <span>{idx + 1}. {prob.toFixed(4)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="card animate-slideInRight text-center py-12">
                  <div className="text-6xl mb-4 opacity-50">🔬</div>
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">Ready to Analyze</h3>
                  <p className="text-gray-500">Upload a plant image and select the plant type to get started.</p>
                </div>
              )}
            </LoadingOverlay>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiseaseRecognition;
