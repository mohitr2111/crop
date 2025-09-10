import React, { useState } from 'react';

const ResultDisplay = ({ result }) => {
  const [activeSection, setActiveSection] = useState('overview');

  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return 'text-emerald-600';
    if (confidence >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getConfidenceBg = (confidence) => {
    if (confidence >= 80) return 'bg-emerald-50 border-emerald-200';
    if (confidence >= 60) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  const getConfidenceGradient = (confidence) => {
    if (confidence >= 80) return 'from-emerald-500 to-green-500';
    if (confidence >= 60) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-pink-500';
  };

  const getSeverityIcon = (confidence) => {
    if (confidence >= 80) return '✅';
    if (confidence >= 60) return '⚠️';
    return '🚨';
  };

  const getDiseaseIcon = (disease) => {
    const icons = {
      'Healthy': '🌱',
      'Bacterial Blight': '🦠',
      'Leaf Spot': '🍃',
      'Powdery Mildew': '⚪',
      'Rust': '🟤',
      'Mosaic Virus': '🌿'
    };
    return icons[disease] || '🔬';
  };

  const sections = [
    { id: 'overview', name: 'Overview', icon: '📊' },
    { id: 'treatment', name: 'Treatment', icon: '💊' },
    { id: 'prevention', name: 'Prevention', icon: '🛡️' },
    { id: 'details', name: 'Details', icon: '📋' }
  ];

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 p-8 lg:p-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-4 shadow-lg">
          <span className="text-2xl text-white">🔬</span>
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
          Analysis Results
        </h2>
        <p className="text-gray-600">AI-powered crop disease diagnosis</p>
      </div>

      <div className={`relative overflow-hidden rounded-2xl p-8 mb-8 border-2 ${getConfidenceBg(result.prediction.confidence)}`}>
        <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
          <div className="text-8xl">{getDiseaseIcon(result.prediction.disease)}</div>
        </div>
        
        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="text-center lg:text-left mb-6 lg:mb-0">
              <div className="flex items-center justify-center lg:justify-start mb-4">
                <div className="text-5xl mr-4">{getDiseaseIcon(result.prediction.disease)}</div>
                <div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-1">
                    {result.prediction.disease}
                  </h3>
                  <p className="text-gray-600">
                    {result.prediction.disease === 'Healthy' ? 'Your crop looks healthy!' : 'Disease detected in your crop'}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <div className={`inline-flex items-center px-6 py-3 rounded-2xl bg-gradient-to-r ${getConfidenceGradient(result.prediction.confidence)} text-white shadow-lg`}>
                <span className="text-2xl mr-3">{getSeverityIcon(result.prediction.confidence)}</span>
                <div>
                  <div className="text-2xl font-bold">
                    {result.prediction.confidence.toFixed(1)}%
                  </div>
                  <div className="text-sm opacity-90">Confidence</div>
                </div>
              </div>
              
              <div className="mt-4 w-48 mx-auto">
                <div className="bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full bg-gradient-to-r ${getConfidenceGradient(result.prediction.confidence)} transition-all duration-1000`}
                    style={{ width: `${result.prediction.confidence}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>0%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center mb-8">
        <div className="bg-gray-100 rounded-2xl p-1">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                activeSection === section.id
                  ? 'bg-white text-gray-800 shadow-md'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <span className="mr-2">{section.icon}</span>
              {section.name}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-96">
        {activeSection === 'overview' && (
          <div className="animate-fadeIn space-y-6">
            {result.imageUrl && (
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6">
                <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                  <span className="text-2xl mr-3">📸</span>
                  Analyzed Image
                </h4>
                <div className="relative group">
                  <img
                    src={result.imageUrl}
                    alt="Analyzed crop"
                    className="w-full max-h-80 object-contain rounded-xl shadow-lg transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-xl transition-colors duration-300"></div>
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                <h4 className="text-lg font-semibold text-blue-900 mb-3 flex items-center">
                  <span className="text-xl mr-2">📊</span>
                  Analysis Summary
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-blue-700">Disease Status:</span>
                    <span className="font-semibold text-blue-900">{result.prediction.disease}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Confidence Level:</span>
                    <span className={`font-semibold ${getConfidenceColor(result.prediction.confidence)}`}>
                      {result.prediction.confidence.toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Risk Level:</span>
                    <span className="font-semibold">
                      {result.prediction.confidence >= 80 ? 'Low' : 
                       result.prediction.confidence >= 60 ? 'Medium' : 'High'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
                <h4 className="text-lg font-semibold text-green-900 mb-3 flex items-center">
                  <span className="text-xl mr-2">🎯</span>
                  Recommended Action
                </h4>
                <div className="text-green-800">
                  {result.prediction.disease === 'Healthy' ? (
                    <p>Continue your current care routine. Your crop is healthy!</p>
                  ) : (
                    <p>Immediate treatment recommended. Check the Treatment tab for detailed steps.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'treatment' && result.remedies && (
          <div className="animate-slideInRight">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100">
              <h4 className="text-2xl font-bold text-green-900 mb-6 flex items-center">
                <span className="text-3xl mr-3">💊</span>
                Treatment Recommendations
              </h4>
              <div className="space-y-4">
                {result.remedies.map((remedy, index) => (
                  <div key={index} className="flex items-start bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mr-4 mt-1">
                      <span className="text-white font-bold text-sm">{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-800 leading-relaxed">{remedy}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeSection === 'prevention' && result.prevention && (
          <div className="animate-slideInLeft">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
              <h4 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
                <span className="text-3xl mr-3">🛡️</span>
                Prevention Guidelines
              </h4>
              <div className="space-y-4">
                {result.prevention.map((tip, index) => (
                  <div key={index} className="flex items-start bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mr-4 mt-1">
                      <span className="text-white font-bold text-sm">{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-800 leading-relaxed">{tip}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeSection === 'details' && (
          <div className="animate-fadeIn">
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8">
              <h4 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="text-3xl mr-3">📋</span>
                Technical Details
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h5 className="font-semibold text-gray-800 mb-4">Analysis Information</h5>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Analysis Date:</span>
                      <span className="font-medium">{new Date(result.timestamp).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Analysis Time:</span>
                      <span className="font-medium">{new Date(result.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Processing Time:</span>
                      <span className="font-medium">{result.processingTime || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Model Version:</span>
                      <span className="font-medium">{result.modelVersion || 'v1.0'}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h5 className="font-semibold text-gray-800 mb-4">Image Information</h5>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">File Size:</span>
                      <span className="font-medium">{result.imageSize || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Format:</span>
                      <span className="font-medium">JPEG/PNG</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Quality:</span>
                      <span className="font-medium text-green-600">High</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">AI Model:</span>
                      <span className="font-medium">CNN Deep Learning</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-4 mt-8">
        <button
          onClick={() => window.print()}
          className="group px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 transform hover:scale-105"
        >
          <span className="flex items-center justify-center space-x-2">
            <span>📄</span>
            <span>Print Report</span>
          </span>
        </button>
        <button
          onClick={() => {
            const data = {
              disease: result.prediction.disease,
              confidence: result.prediction.confidence,
              timestamp: result.timestamp,
              remedies: result.remedies
            };
            navigator.clipboard.writeText(JSON.stringify(data, null, 2));
            alert('Results copied to clipboard!');
          }}
          className="group px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
          <span className="relative flex items-center justify-center space-x-2">
            <span>📋</span>
            <span>Copy Results</span>
          </span>
        </button>
      </div>
    </div>
  );
};

export default ResultDisplay;
