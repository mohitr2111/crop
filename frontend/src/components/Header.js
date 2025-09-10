import React from 'react';

const Header = () => {
  return (
    <div className="text-center mb-12">
      <div className="flex items-center justify-center mb-6">
        <div className="relative">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg transform rotate-3 hover:rotate-6 transition-transform duration-300">
            <span className="text-2xl text-white">🌱</span>
          </div>
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center shadow-md">
            <span className="text-xs">🔬</span>
          </div>
        </div>
        <div className="ml-4">
          <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent">
            CropCare AI
          </h1>
          <div className="flex items-center justify-center mt-1">
            <div className="h-1 w-8 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full"></div>
            <div className="h-1 w-4 bg-gradient-to-r from-green-500 to-teal-500 rounded-full ml-1"></div>
          </div>
        </div>
      </div>

      <p className="text-xl text-gray-600 mb-4 font-medium">
        Advanced AI-Powered Crop Disease Detection
      </p>
      
      <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
        Upload crop images to get instant disease diagnosis with treatment recommendations. 
        Powered by deep learning for accurate and reliable results.
      </p>

      <div className="flex items-center justify-center space-x-8 mt-8">
        <div className="text-center">
          <div className="text-2xl font-bold text-emerald-600">99.2%</div>
          <div className="text-sm text-gray-500">Accuracy</div>
        </div>
        <div className="w-px h-8 bg-gray-300"></div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">6</div>
          <div className="text-sm text-gray-500">Disease Types</div>
        </div>
        <div className="w-px h-8 bg-gray-300"></div>
        <div className="text-center">
          <div className="text-2xl font-bold text-teal-600">&lt;3s</div>
          <div className="text-sm text-gray-500">Analysis Time</div>
        </div>
      </div>
    </div>
  );
};

export default Header;
