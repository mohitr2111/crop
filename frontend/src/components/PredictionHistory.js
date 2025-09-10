import React from 'react';

const PredictionHistory = ({ history }) => {
  const getStatusIcon = (disease) => {
    return disease === 'Healthy' ? '✅' : '🦠';
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return 'text-green-600';
    if (confidence >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (history.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="text-6xl mb-4">📊</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Prediction History</h2>
        <p className="text-gray-600 mb-6">No predictions yet. Upload your first crop image to get started!</p>
        <div className="bg-gray-50 rounded-lg p-6">
          <p className="text-sm text-gray-500">
            Your prediction history will appear here after you analyze crop images.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        📊 Prediction History
      </h2>

      <div className="space-y-4">
        {history.map((prediction, index) => (
          <div
            key={prediction._id || index}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-2xl">
                  {getStatusIcon(prediction.prediction.disease)}
                </div>
                <div>
                  <h3 className="font-medium text-gray-800">
                    {prediction.prediction.disease}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {new Date(prediction.timestamp).toLocaleDateString()} at{' '}
                    {new Date(prediction.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className={`font-bold ${getConfidenceColor(prediction.prediction.confidence)}`}>
                  {prediction.prediction.confidence.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-500">Confidence</div>
              </div>
            </div>

            <details className="mt-3">
              <summary className="cursor-pointer text-sm text-primary-600 hover:text-primary-700">
                View Details
              </summary>
              <div className="mt-3 pt-3 border-t border-gray-100">
                {prediction.imageUrl && (
                  <div className="mb-3">
                    <img
                      src={prediction.imageUrl}
                      alt="Analyzed crop"
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                  </div>
                )}
                
                {prediction.remedies && prediction.remedies.length > 0 && (
                  <div className="mb-3">
                    <h4 className="text-sm font-medium text-gray-700 mb-1">Remedies Applied:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {prediction.remedies.slice(0, 2).map((remedy, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-green-500 mr-1">•</span>
                          {remedy}
                        </li>
                      ))}
                      {prediction.remedies.length > 2 && (
                        <li className="text-gray-400">
                          +{prediction.remedies.length - 2} more remedies
                        </li>
                      )}
                    </ul>
                  </div>
                )}

                <div className="text-xs text-gray-400">
                  Image: {prediction.filename || 'Unknown'} | 
                  Model: {prediction.modelVersion || 'v1.0'}
                </div>
              </div>
            </details>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-700 mb-4">Summary Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">
              {history.length}
            </div>
            <div className="text-sm text-gray-600">Total Scans</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {history.filter(h => h.prediction.disease === 'Healthy').length}
            </div>
            <div className="text-sm text-gray-600">Healthy</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">
              {history.filter(h => h.prediction.disease !== 'Healthy').length}
            </div>
            <div className="text-sm text-gray-600">Diseased</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {history.length > 0 ? 
                (history.reduce((sum, h) => sum + h.prediction.confidence, 0) / history.length).toFixed(1) 
                : '0'}%
            </div>
            <div className="text-sm text-gray-600">Avg Confidence</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionHistory;
