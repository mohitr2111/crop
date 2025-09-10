import React, { useRef } from 'react';

const WizardStep = ({ 
  currentStep, 
  selectedImage, 
  previewUrl, 
  result, 
  onImageSelect, 
  onAnalyze, 
  onReset,
  loading 
}) => {
  const fileInputRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) onImageSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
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
    <div className="bg-white rounded-2xl shadow-lg p-8 min-h-96">
      {currentStep === 1 && (
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Upload Your Crop Image
          </h2>
          
          <div
            className="border-2 border-dashed border-gray-300 rounded-xl p-12 hover:border-green-400 transition-colors cursor-pointer"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="text-6xl mb-4">📸</div>
            <p className="text-lg text-gray-600 mb-4">
              Drag and drop your image here, or click to browse
            </p>
            <p className="text-sm text-gray-500">
              Supports JPG, PNG, GIF • Max 10MB
            </p>
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => onImageSelect(e.target.files[0])}
            className="hidden"
          />
        </div>
      )}

      {currentStep === 2 && previewUrl && (
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Confirm Your Image
          </h2>
          
          <div className="mb-8">
            <img
              src={previewUrl}
              alt="Selected crop"
              className="max-w-full max-h-80 mx-auto rounded-xl shadow-md"
            />
          </div>
          
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
            >
              Choose Different Image
            </button>
            <button
              onClick={onAnalyze}
              className="px-8 py-3 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition-colors"
            >
              Analyze Image
            </button>
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => onImageSelect(e.target.files[0])}
            className="hidden"
          />
        </div>
      )}

      {currentStep === 3 && (
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Analyzing Your Crop
          </h2>
          
          <div className="mb-8">
            <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <p className="text-lg text-gray-600">
              Our AI is examining your crop for diseases...
            </p>
          </div>
        </div>
      )}

      {currentStep === 4 && result && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Analysis Results
          </h2>
          
          <div className={`rounded-xl p-6 mb-8 border-2 ${getConfidenceBg(result.prediction.confidence)}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="text-4xl mr-4">
                  {getDiseaseIcon(result.prediction.disease)}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {result.prediction.disease}
                  </h3>
                  <p className="text-gray-600">
                    {result.prediction.disease === 'Healthy' 
                      ? 'Your crop looks healthy!' 
                      : 'Disease detected in your crop'
                    }
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-3xl font-bold ${getConfidenceColor(result.prediction.confidence)}`}>
                  {result.prediction.confidence.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-500">Confidence</div>
              </div>
            </div>
          </div>

          {result.remedies && result.remedies.length > 0 && (
            <div className="mb-8">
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

          <div className="flex justify-center space-x-4">
            <button
              onClick={onReset}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
            >
              Analyze Another Image
            </button>
            <button
              onClick={() => {
                const data = {
                  disease: result.prediction.disease,
                  confidence: result.prediction.confidence,
                  timestamp: result.timestamp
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
      )}
    </div>
  );
};

export default WizardStep;
