import React from 'react';
//this is overlay

const LoadingOverlay = () => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-sm mx-4 text-center">
        <div className="relative mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto animate-bounce">
            <span className="text-2xl text-white">🌱</span>
          </div>
          <div className="absolute inset-0 w-16 h-16 border-4 border-emerald-200 rounded-2xl mx-auto animate-ping"></div>
        </div>

        <h3 className="text-xl font-bold text-gray-800 mb-2">Analyzing Your Crop</h3>
        <p className="text-gray-600 mb-6">Our AI is examining the image for disease patterns...</p>

        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div className="bg-gradient-to-r from-emerald-500 to-green-500 h-2 rounded-full animate-pulse" style={{ width: '70%' }}></div>
        </div>

        <div className="space-y-2 text-sm text-gray-500">
          <div className="flex items-center justify-between">
            <span>Processing image...</span>
            <span className="text-green-500">✓</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Running AI analysis...</span>
            <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <div className="flex items-center justify-between text-gray-400">
            <span>Generating recommendations...</span>
            <span>⏳</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;
