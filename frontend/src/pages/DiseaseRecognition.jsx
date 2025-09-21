import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';
import { analyzeImage } from '../services/disease';
import { validateFile, formatConfidence, getSeverityBadgeClass } from '../utils/helpers';
import { PLANT_TYPES } from '../utils/constants';
import { LoadingOverlay } from '../components/common/Loading';
import TreeBackground from '../components/animations/TreeBackground';

const DiseaseRecognition = ({ user }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [plantType, setPlantType] = useState('');
  const [notes, setNotes] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      const validation = validateFile(file);
      if (!validation.isValid) {
        toast.error(validation.error);
        return;
      }

      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setAnalysisResult(null); // Reset previous results
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpg', '.jpeg', '.png', '.gif']
    },
    multiple: false,
    maxSize: 10 * 1024 * 1024 // 10MB
  });

  const handleAnalyze = async () => {
    if (!selectedFile) {
      toast.error('Please select an image first');
      return;
    }

    if (!plantType) {
      toast.error('Please select a plant type');
      return;
    }

    setIsAnalyzing(true);

    try {
      const result = await analyzeImage(selectedFile, plantType, null, notes);
      setAnalysisResult(result);
      toast.success('Analysis completed successfully!');
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error('Analysis failed. Please try again.');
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
          <h1 className="section-title">
            🔍 Plant Disease Recognition
          </h1>
          <p className="text-lg text-emerald-700 max-w-2xl mx-auto">
            Upload a photo of your plant to get instant AI-powered disease detection and treatment recommendations.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Upload Section */}
            <div className="space-y-6">
              <div className="card animate-slideInLeft">
                <h2 className="text-xl font-semibold text-emerald-600 mb-4 flex items-center">
                  <span className="mr-2">📸</span>
                  Upload Plant Image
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
                      <img
                        src={previewUrl}
                        alt="Preview"
                        className="max-w-full max-h-48 mx-auto rounded-lg shadow-md"
                      />
                      <p className="text-sm text-green-600 font-medium">
                        ✅ {selectedFile.name}
                      </p>
                    </div>
                  ) : isDragActive ? (
                    <div className="space-y-2">
                      <div className="text-4xl">📤</div>
                      <p className="text-emerald-600">Drop the image here...</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="text-6xl text-emerald-400">📷</div>
                      <div>
                        <p className="text-lg font-medium text-emerald-600 mb-2">
                          Drag & drop your plant image here
                        </p>
                        <p className="text-sm text-emerald-500 mb-4">
                          or click to select files
                        </p>
                        <p className="text-xs text-gray-500">
                          Supports JPG, PNG, GIF (max 10MB)
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Plant Type Selection */}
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
                    placeholder="Describe any symptoms you've noticed..."
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <button
                    onClick={handleAnalyze}
                    disabled={!selectedFile || !plantType || isAnalyzing}
                    className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isAnalyzing ? (
                      <>
                        <span className="animate-spin mr-2">🔄</span>
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <span className="mr-2">🔍</span>
                        Analyze Image
                      </>
                    )}
                  </button>

                  {(selectedFile || analysisResult) && (
                    <button
                      onClick={handleNewScan}
                      className="btn-outline"
                    >
                      New Scan
                    </button>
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
                      <span className="mr-2">📋</span>
                      Analysis Results
                    </h2>

                    {analysisResult.analysisResults.map((result, index) => (
                      <div key={index} className="space-y-4">
                        {/* Disease Name & Confidence */}
                        <div className="bg-emerald-50 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-bold text-emerald-700">
                              {result.diseaseName}
                            </h3>
                            <span className="text-sm font-medium text-emerald-600">
                              {formatConfidence(result.confidence)} confident
                            </span>
                          </div>

                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-emerald-600">Severity:</span>
                            <span className={getSeverityBadgeClass(result.severity)}>
                              {result.severity}
                            </span>
                          </div>
                        </div>

                        {/* Symptoms */}
                        {result.symptoms && result.symptoms.length > 0 && (
                          <div>
                            <h4 className="font-semibold text-emerald-700 mb-2 flex items-center">
                              <span className="mr-2">🔍</span>
                              Symptoms Detected
                            </h4>
                            <ul className="list-disc list-inside space-y-1 text-sm text-emerald-600">
                              {result.symptoms.map((symptom, idx) => (
                                <li key={idx}>{symptom}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Treatment Recommendations */}
                        {result.treatment && (
                          <div className="space-y-3">
                            <h4 className="font-semibold text-emerald-700 flex items-center">
                              <span className="mr-2">💊</span>
                              Treatment Recommendations
                            </h4>

                            {result.treatment.immediate && result.treatment.immediate.length > 0 && (
                              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                                <h5 className="font-medium text-red-700 mb-2">🚨 Immediate Action</h5>
                                <ul className="list-disc list-inside space-y-1 text-sm text-red-600">
                                  {result.treatment.immediate.map((action, idx) => (
                                    <li key={idx}>{action}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {result.treatment.organic && result.treatment.organic.length > 0 && (
                              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                                <h5 className="font-medium text-green-700 mb-2">🌿 Organic Treatment</h5>
                                <ul className="list-disc list-inside space-y-1 text-sm text-green-600">
                                  {result.treatment.organic.map((treatment, idx) => (
                                    <li key={idx}>{treatment}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {result.treatment.preventive && result.treatment.preventive.length > 0 && (
                              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                                <h5 className="font-medium text-blue-700 mb-2">🛡️ Prevention</h5>
                                <ul className="list-disc list-inside space-y-1 text-sm text-blue-600">
                                  {result.treatment.preventive.map((prevention, idx) => (
                                    <li key={idx}>{prevention}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Risk Factors */}
                        {result.riskFactors && result.riskFactors.length > 0 && (
                          <div>
                            <h4 className="font-semibold text-emerald-700 mb-2 flex items-center">
                              <span className="mr-2">⚠️</span>
                              Risk Factors
                            </h4>
                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                              <ul className="list-disc list-inside space-y-1 text-sm text-yellow-700">
                                {result.riskFactors.map((factor, idx) => (
                                  <li key={idx}>{factor}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Action Buttons */}
                    <div className="flex space-x-3 pt-4 border-t border-gray-200">
                      <button
                        onClick={() => window.print()}
                        className="btn-outline text-sm"
                      >
                        <span className="mr-1">🖨️</span>
                        Print Report
                      </button>
                      <button
                        onClick={handleNewScan}
                        className="btn-primary text-sm"
                      >
                        <span className="mr-1">➕</span>
                        New Analysis
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="card animate-slideInRight">
                    <div className="text-center py-12">
                      <div className="text-6xl mb-4 opacity-50">🔬</div>
                      <h3 className="text-lg font-semibold text-gray-600 mb-2">
                        Ready to Analyze
                      </h3>
                      <p className="text-gray-500">
                        Upload a plant image and select the plant type to get started.
                      </p>
                    </div>
                  </div>
                )}
              </LoadingOverlay>
            </div>
          </div>

          {/* Tips Section */}
          <div className="mt-12 card animate-fadeIn">
            <h3 className="text-xl font-semibold text-emerald-600 mb-4 text-center">
              📸 Tips for Better Results
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4">
                <div className="text-3xl mb-2">🌟</div>
                <h4 className="font-medium text-emerald-700 mb-1">Good Lighting</h4>
                <p className="text-sm text-emerald-600">Take photos in natural daylight</p>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl mb-2">🎯</div>
                <h4 className="font-medium text-emerald-700 mb-1">Close-up Shot</h4>
                <p className="text-sm text-emerald-600">Focus on affected plant parts</p>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl mb-2">📐</div>
                <h4 className="font-medium text-emerald-700 mb-1">Clear Image</h4>
                <p className="text-sm text-emerald-600">Avoid blurry or shaky photos</p>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl mb-2">🍃</div>
                <h4 className="font-medium text-emerald-700 mb-1">Full Leaf View</h4>
                <p className="text-sm text-emerald-600">Include entire affected leaf</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiseaseRecognition;
