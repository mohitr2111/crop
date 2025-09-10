import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { isValidImageFile, formatFileSize } from '../config/api';
import { apiService, handleApiError } from '../services/apiService';

const ModelAnalysis = () => {
  const { modelName } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [modelInfo, setModelInfo] = useState(null);
  const [loadingModelInfo, setLoadingModelInfo] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  useEffect(() => {
    fetchModelInfo();
  }, [modelName]);

  const fetchModelInfo = async () => {
    setLoadingModelInfo(true);
    try {
      const response = await axios.get(`http://localhost:8000/model/${modelName}/info`);
      setModelInfo(response.data);
    } catch (error) {
      console.error('Error fetching model info:', error);
      if (error.response?.status === 404) {
        navigate('/upload');
      }
    } finally {
      setLoadingModelInfo(false);
    }
  };

  const handleImageSelect = (file) => {
    if (file && isValidImageFile(file)) {
      setSelectedImage(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setResult(null);
    } else if (file) {
      alert(`Invalid file. Please select an image file (JPG, PNG, GIF, BMP, WebP) under ${formatFileSize(10 * 1024 * 1024)}.`);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleImageSelect(files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragActive(false);
  };

  const openFileDialog = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const openCamera = () => {
    if (cameraInputRef.current) {
      cameraInputRef.current.click();
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setResult(null);
    setError(null);
    setLoading(true);

    try {
      console.log('Starting analysis with model:', modelName);
      console.log('Selected image:', selectedImage);
      
      const response = await apiService.predictWithModel(modelName, selectedImage);
      console.log('API response:', response);
      
      setResult(response);
    } catch (error) {
      console.error('Analysis error:', error);
      console.error('Error details:', error.response?.data);
      setError(handleApiError(error, 'Analysis failed. Please try again.'));
    } finally {
      setIsAnalyzing(false);
      setLoading(false);
    }
  };

  const resetUpload = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    setResult(null);
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return 'text-green-600';
    if (confidence >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getConfidenceBg = (confidence) => {
    if (confidence >= 80) return 'bg-green-50 border-green-200';
    if (confidence >= 60) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  const getDiseaseIcon = (disease) => {
    const icons = {
      'Healthy': '✅',
      'healthy': '✅',
      'Bacterial': '🦠',
      'bacterial': '🦠',
      'Blight': '🍂',
      'blight': '🍂',
      'Spot': '🟤',
      'spot': '🟤',
      'Mold': '🟢',
      'mold': '🟢',
      'Rust': '🟠',
      'rust': '🟠',
      'Virus': '🦠',
      'virus': '🦠'
    };
    
    for (const [key, icon] of Object.entries(icons)) {
      if (disease.toLowerCase().includes(key.toLowerCase())) {
        return icon;
      }
    }
    
    return '🔬';
  };

  if (loadingModelInfo) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center justify-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mr-4"></div>
          <span className="text-xl text-gray-600">Loading model information...</span>
        </div>
      </div>
    );
  }

  if (!modelInfo) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center py-16">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Model Not Found</h2>
          <p className="text-gray-600 mb-6">The requested model "{modelName}" could not be found.</p>
          <button
            onClick={() => navigate('/upload')}
            className="px-6 py-3 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition-colors"
          >
            Back to Model Selection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-8">
        <button
          onClick={() => navigate('/upload')}
          className="inline-flex items-center text-green-600 hover:text-green-700 mb-4 transition-colors"
        >
          <span className="mr-2">←</span>
          Back to Model Selection
        </button>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          {modelInfo.name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} Analysis
        </h1>
        <p className="text-lg text-gray-600">
          Upload an image for analysis using this specialized AI model
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="text-xl mr-2">🤖</span>
          Model Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Classes</p>
            <p className="font-semibold text-gray-900">{modelInfo.num_classes}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Input Size</p>
            <p className="font-semibold text-gray-900">{modelInfo.input_shape[1]}×{modelInfo.input_shape[2]}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Output Shape</p>
            <p className="font-semibold text-gray-900">{modelInfo.output_shape.join('×')}</p>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-sm text-gray-600 mb-2">Detectable Classes:</p>
          <div className="flex flex-wrap gap-2">
            {modelInfo.classes.map((className, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
              >
                {className.replace(/_/g, ' ')}
              </span>
            ))}
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <div className="flex items-center">
            <span className="text-red-500 text-xl mr-3">⚠️</span>
            <p className="text-red-800">{error}</p>
          </div>
        </div>
      )}

      {!result ? (
        <div className="space-y-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
            {!selectedImage ? (
              <div
                className={`border-2 border-dashed rounded-xl p-8 sm:p-12 text-center transition-all duration-200 cursor-pointer ${
                  dragActive
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-300 hover:border-green-400 hover:bg-gray-50'
                }`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={openFileDialog}
              >
                <div className="text-4xl sm:text-6xl mb-4">📸</div>
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">
                  Upload Crop Image
                </h3>
                <p className="text-gray-600 mb-6">
                  Drag and drop an image here, or click to select
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openFileDialog();
                    }}
                    className="px-6 py-3 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition-colors"
                  >
                    Choose File
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openCamera();
                    }}
                    className="px-6 py-3 border-2 border-green-500 text-green-500 rounded-xl font-medium hover:bg-green-50 transition-colors"
                  >
                    Take Photo
                  </button>
                </div>
                <p className="text-sm text-gray-500 mt-4">
                  Supported formats: JPG, PNG, GIF, BMP, WebP (Max: 10MB)
                </p>
              </div>
            ) : (
              <div className="text-center">
                <div className="mb-6">
                  <img
                    src={previewUrl}
                    alt="Selected crop"
                    className="max-w-full max-h-96 mx-auto rounded-xl shadow-lg"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing || loading}
                    className={`px-8 py-3 rounded-xl font-medium transition-colors ${
                      isAnalyzing || loading
                        ? 'bg-gray-400 text-white cursor-not-allowed'
                        : 'bg-green-500 text-white hover:bg-green-600'
                    }`}
                  >
                    {isAnalyzing || loading ? (
                      <>
                        <span className="animate-spin inline-block mr-2">⏳</span>
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <span className="mr-2">🔍</span>
                        Analyze Image
                      </>
                    )}
                  </button>
                  <button
                    onClick={resetUpload}
                    className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                  >
                    Choose Different Image
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Analysis Results
            </h2>
            
            <div className={`rounded-xl p-6 mb-6 border-2 ${getConfidenceBg(result.confidence)}`}>
              <div className="flex flex-col sm:flex-row items-center justify-between">
                <div className="flex items-center mb-4 sm:mb-0">
                  <div className="text-4xl mr-4">
                    {getDiseaseIcon(result.disease)}
                  </div>
                  <div className="text-center sm:text-left">
                    <h3 className="text-2xl font-bold text-gray-900">
                      {result.disease.replace(/_/g, ' ')}
                    </h3>
                    <p className="text-gray-600">
                      Model: {result.model_used}
                    </p>
                  </div>
                </div>
                <div className="text-center">
                  <div className={`text-3xl font-bold ${getConfidenceColor(result.confidence)}`}>
                    {result.confidence.toFixed(1)}%
                  </div>
                  <div className="text-sm text-gray-500">Confidence</div>
                </div>
              </div>
            </div>

            {result.all_predictions && Object.keys(result.all_predictions).length > 1 && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">All Predictions</h4>
                <div className="space-y-2">
                  {Object.entries(result.all_predictions)
                    .sort(([,a], [,b]) => b - a)
                    .map(([className, confidence]) => (
                      <div key={className} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium text-gray-900">
                          {className.replace(/_/g, ' ')}
                        </span>
                        <div className="flex items-center">
                          <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                            <div
                              className="bg-green-500 h-2 rounded-full"
                              style={{ width: `${confidence}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-gray-600 w-12 text-right">
                            {confidence.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={resetUpload}
                className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
              >
                Analyze Another Image
              </button>
              <button
                onClick={() => {
                  const data = {
                    model: result.model_used,
                    disease: result.disease,
                    confidence: result.confidence,
                    all_predictions: result.all_predictions,
                    timestamp: new Date().toISOString()
                  };
                  navigator.clipboard.writeText(JSON.stringify(data, null, 2));
                  alert('Results copied to clipboard!');
                }}
                className="px-6 py-3 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition-colors"
              >
                Copy Results
              </button>
              <button
                onClick={() => navigate('/upload')}
                className="px-6 py-3 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition-colors"
              >
                Try Different Model
              </button>
            </div>
          </div>
        </div>
      )}

      <input
        type="file"
        ref={fileInputRef}
        onChange={(e) => handleImageSelect(e.target.files[0])}
        accept="image/*"
        className="hidden"
      />
      <input
        type="file"
        ref={cameraInputRef}
        onChange={(e) => handleImageSelect(e.target.files[0])}
        accept="image/*"
        capture="environment"
        className="hidden"
      />
    </div>
  );
};

export default ModelAnalysis;
