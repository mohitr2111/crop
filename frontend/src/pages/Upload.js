import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { getApiUrl, isValidImageFile, formatFileSize } from '../config/api';
import { apiService, handleApiError } from '../services/apiService';

const API_BASE_URL = 'http://localhost:5001/api';

const Upload = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [cropName, setCropName] = useState('');
  const [isListening, setIsListening] = useState(false);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const navigate = useNavigate();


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
    const file = e.dataTransfer.files[0];
    handleImageSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragActive(false);
  };

  const startVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice recognition not supported in this browser');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setCropName(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
      alert('Voice recognition error. Please try again.');
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const openCamera = () => {
    if (cameraInputRef.current) {
      cameraInputRef.current.click();
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;
    
    setLoading(true);

    try {
      const response = await apiService.uploadImage(selectedImage, cropName);
      setResult(response);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = handleApiError(error, 'Analysis failed. Please try again.');
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const resetUpload = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    setResult(null);
    setCropName('');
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
      'Bacterial Blight': '🦠',
      'Leaf Spot': '🍃',
      'Powdery Mildew': '⚪',
      'Rust': '🟤',
      'Mosaic Virus': '🌿'
    };
    return icons[disease] || '🔬';
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Upload Crop Image
        </h1>
        <p className="text-lg text-gray-600">
          Upload a clear photo of your crop for AI-powered disease analysis
        </p>
      </div>


      <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="text-xl mr-2">🌾</span>
          Crop Information (Optional)
        </h3>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              value={cropName}
              onChange={(e) => setCropName(e.target.value)}
              placeholder="Enter crop name (e.g., Wheat, Rice, Corn)"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-green-500 focus:outline-none transition-colors text-gray-900"
            />
          </div>
          <button
            onClick={startVoiceInput}
            disabled={isListening}
            className={`px-6 py-3 rounded-xl font-medium transition-colors flex items-center justify-center ${
              isListening
                ? 'bg-red-500 text-white'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            {isListening ? (
              <>
                <span className="animate-pulse mr-2">🎤</span>
                Listening...
              </>
            ) : (
              <>
                <span className="mr-2">🎤</span>
                Voice Input
              </>
            )}
          </button>
        </div>
        <p className="text-sm text-gray-500 mt-2">
          This will be used for general analysis with the default model
        </p>
      </div>

      {!result ? (
        <div className="space-y-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
            {!selectedImage ? (
              <div
                className={`border-2 border-dashed rounded-xl p-8 sm:p-12 text-center transition-all duration-200 cursor-pointer ${
                  dragActive
                    ? 'border-green-400 bg-green-50'
                    : 'border-gray-300 hover:border-green-400 hover:bg-green-50'
                }`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="text-6xl mb-4">📸</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Drop your image here
                </h3>
                <p className="text-gray-600 mb-4">
                  or click to browse files
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openCamera();
                    }}
                    className="px-6 py-3 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition-colors flex items-center justify-center"
                  >
                    <span className="mr-2">📷</span>
                    Open Camera
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    className="px-6 py-3 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition-colors flex items-center justify-center"
                  >
                    <span className="mr-2">📁</span>
                    Browse Files
                  </button>
                </div>
                
                <p className="text-sm text-gray-500">
                  Supports JPG, PNG, GIF • Max 10MB
                </p>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageSelect(e.target.files[0])}
                  className="hidden"
                />
                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={(e) => handleImageSelect(e.target.files[0])}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="text-center">
                <div className="mb-6">
                  <img
                    src={previewUrl}
                    alt="Selected crop"
                    className="max-w-full max-h-80 mx-auto rounded-xl shadow-md"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                  >
                    Choose Different Image
                  </button>
                  <button
                    onClick={handleAnalyze}
                    disabled={loading}
                    className="px-8 py-3 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {loading ? 'Analyzing...' : 'Analyze Image'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {loading && (
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Analyzing Your Crop
              </h3>
              <p className="text-gray-600">
                Our AI is examining your crop for diseases...
              </p>
            </div>
          )}

          <div className="bg-blue-50 rounded-2xl p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="text-xl mr-2">💡</span>
              Tips for Best Results
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Take photos in good lighting conditions
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Focus on the affected area of the plant
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Ensure the image is clear and not blurry
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Include leaves and visible symptoms
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Analysis Results
            </h2>
            
            <div className={`rounded-xl p-6 mb-6 border-2 ${result?.prediction?.confidence ? getConfidenceBg(result.prediction.confidence) : 'bg-gray-50 border-gray-200'}`}>
              <div className="flex flex-col sm:flex-row items-center justify-between">
                <div className="flex items-center mb-4 sm:mb-0">
                  <div className="text-4xl mr-4">
                    {result?.prediction?.disease ? getDiseaseIcon(result.prediction.disease) : '🔍'}
                  </div>
                  <div className="text-center sm:text-left">
                    <h3 className="text-2xl font-bold text-gray-900">
                      {result?.prediction?.disease || 'Analysis Complete'}
                    </h3>
                    <p className="text-gray-600">
                      {result?.prediction?.disease === 'Healthy' 
                        ? 'Your crop looks healthy!' 
                        : result?.prediction?.disease
                        ? 'Disease detected in your crop'
                        : 'Analysis results available'
                      }
                    </p>
                  </div>
                </div>
                {result?.prediction?.confidence && (
                  <div className="text-center">
                    <div className={`text-3xl font-bold ${getConfidenceColor(result.prediction.confidence)}`}>
                      {result.prediction.confidence.toFixed(1)}%
                    </div>
                    <div className="text-sm text-gray-500">Confidence</div>
                  </div>
                )}
              </div>
            </div>

            {result.remedies && result.remedies.length > 0 && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <span className="text-xl mr-2">💊</span>
                  Treatment Recommendations
                </h4>
                <div className="bg-green-50 rounded-xl p-6">
                  <ul className="space-y-3">
                    {result.remedies.slice(0, 3).map((remedy, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mr-3 mt-0.5">
                          <span className="text-white text-xs font-bold">{index + 1}</span>
                        </div>
                        <span className="text-gray-800">{remedy}</span>
                      </li>
                    ))}
                  </ul>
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
                    disease: result?.prediction?.disease || 'Unknown',
                    confidence: result?.prediction?.confidence || 0,
                    timestamp: result?.timestamp || new Date().toISOString()
                  };
                  navigator.clipboard.writeText(JSON.stringify(data, null, 2));
                  alert('Results copied to clipboard!');
                }}
                className="px-6 py-3 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition-colors"
              >
                Copy Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Upload;
