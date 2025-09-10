import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { getApiUrl } from '../config/api';

const API_BASE_URL = 'http://localhost:5001/api';

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/results`, {
        timeout: 10000
      });
      setHistory(response.data);
      setError(null);
    } catch (error) {
      console.error('Error fetching history:', error);
      let errorMessage = 'Failed to load prediction history';
      if (error.code === 'ECONNREFUSED' || error.message.includes('Network Error')) {
        errorMessage = 'Unable to connect to the server. Please check if the backend is running.';
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return 'text-green-600 bg-green-100';
    if (confidence >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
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

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading prediction history...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Error Loading History</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchHistory}
            className="px-6 py-3 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Prediction History
        </h1>
        <p className="text-lg text-gray-600">
          View your previous crop disease analyses and results
        </p>
      </div>

      {history.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-1">
                {history.length}
              </div>
              <div className="text-gray-600 text-sm sm:text-base">Total Scans</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-1">
                {history.filter(item => item.prediction.disease === 'Healthy').length}
              </div>
              <div className="text-gray-600 text-sm sm:text-base">Healthy</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-red-600 mb-1">
                {history.filter(item => item.prediction.disease !== 'Healthy').length}
              </div>
              <div className="text-gray-600 text-sm sm:text-base">Diseased</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1">
                {history.length > 0 ? Math.round(history.reduce((acc, item) => acc + item.prediction.confidence, 0) / history.length) : 0}%
              </div>
              <div className="text-gray-600 text-sm sm:text-base">Avg Confidence</div>
            </div>
          </div>
        </div>
      )}

      {history.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📋</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No History Yet</h2>
          <p className="text-gray-600 mb-6">
            Start by uploading your first crop image for analysis
          </p>
          <a
            href="/upload"
            className="inline-flex items-center px-6 py-3 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition-colors"
          >
            <span className="mr-2">📸</span>
            Upload Image
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((item, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              {item.imageUrl && (
                <div className="aspect-video bg-gray-100 relative overflow-hidden">
                  <img
                    src={`http://localhost:5001${item.imageUrl}`}
                    alt="Crop analysis"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              )}
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <span className="text-2xl mr-2">
                      {getDiseaseIcon(item.prediction.disease)}
                    </span>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {item.prediction.disease}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {formatDate(item.timestamp)}
                      </p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getConfidenceColor(item.prediction.confidence)}`}>
                    {item.prediction.confidence.toFixed(1)}%
                  </div>
                </div>

                {item.remedies && item.remedies.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Treatment:</p>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {item.remedies[0]}
                    </p>
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      const data = {
                        disease: item.prediction.disease,
                        confidence: item.prediction.confidence,
                        timestamp: item.timestamp,
                        remedies: item.remedies
                      };
                      navigator.clipboard.writeText(JSON.stringify(data, null, 2));
                      alert('Results copied to clipboard!');
                    }}
                    className="flex-1 px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Copy
                  </button>
                  <button
                    onClick={async () => {
                      if (window.confirm('Are you sure you want to delete this record?')) {
                        try {
                          await axios.delete(`${API_BASE_URL}/results/${item._id}`);
                          fetchHistory();
                          alert('Record deleted successfully!');
                        } catch (error) {
                          console.error('Error deleting record:', error);
                          alert('Failed to delete record. Please try again.');
                        }
                      }
                    }}
                    className="px-3 py-2 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {history.length > 0 && (
        <div className="text-center mt-8">
          <button
            onClick={fetchHistory}
            className="px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
          >
            Refresh History
          </button>
        </div>
      )}
    </div>
  );
};

export default History;
