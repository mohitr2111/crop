import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (location.state?.result) {
      setResult(location.state.result);
    } else {
      navigate('/upload');
    }
  }, [location.state, navigate]);

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.8) return 'text-green-600';
    if (confidence >= 0.6) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getConfidenceIcon = (confidence) => {
    if (confidence >= 0.8) {
      return <span className="inline-block w-6 h-6 text-green-600">✓</span>;
    }
    return <span className="inline-block w-6 h-6 text-yellow-600">⚠</span>;
  };

  if (!result) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading results...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <button
            onClick={() => navigate('/upload')}
            className="flex items-center text-green-600 hover:text-green-700 mb-4"
          >
            <span className="mr-2">←</span>
            Back to Upload
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Analysis Results</h1>
          <p className="text-gray-600 mt-2">
            {result.model_used && `Analyzed using ${result.model_used} model`}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-gray-900">Prediction Result</h2>
            {getConfidenceIcon(result.prediction?.confidence || 0)}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Detected Disease
                </label>
                <div className="text-2xl font-bold text-gray-900">
                  {result.prediction?.disease || 'Unknown'}
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confidence Level
                </label>
                <div className={`text-xl font-semibold ${getConfidenceColor(result.prediction?.confidence || 0)}`}>
                  {((result.prediction?.confidence || 0) * 100).toFixed(1)}%
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div
                    className="bg-green-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(result.prediction?.confidence || 0) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div>
              {result.total_classes && (
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Model Information
                  </label>
                  <div className="text-sm text-gray-600">
                    <p>Total Classes: {result.total_classes}</p>
                    <p>Predicted Class Index: {result.predicted_class_index}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {result.all_predictions && Object.keys(result.all_predictions).length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">All Predictions</h3>
            <div className="space-y-3">
              {Object.entries(result.all_predictions)
                .sort(([,a], [,b]) => b - a)
                .map(([disease, confidence]) => (
                  <div key={disease} className="flex justify-between items-center">
                    <span className="text-gray-700">{disease}</span>
                    <div className="flex items-center space-x-2">
                      <span className={`font-medium ${getConfidenceColor(confidence)}`}>
                        {(confidence * 100).toFixed(1)}%
                      </span>
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full"
                          style={{ width: `${confidence * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => navigate('/upload')}
            className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            Analyze Another Image
          </button>
          <button
            onClick={() => navigate('/')}
            className="flex-1 bg-gray-600 text-white py-3 px-6 rounded-lg hover:bg-gray-700 transition-colors font-medium"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;
