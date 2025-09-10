import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="container mx-auto px-4 py-12 sm:py-16 lg:py-20">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32 bg-green-500 rounded-full mb-8 shadow-xl">
            <span className="text-4xl sm:text-5xl text-white">🌱</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 animate-fade-in">
            Welcome to
            <span className="block text-green-600 mt-2">AgriLens</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Protect your crops with AI-powered disease detection. Upload a photo of your plant 
            and get instant analysis with treatment recommendations from our advanced machine learning system.
          </p>

          <Link
            to="/upload"
            className="inline-flex items-center px-8 py-4 bg-green-500 text-white text-lg font-semibold rounded-full hover:bg-green-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <span className="mr-2">📸</span>
            Start Analysis
          </Link>
        </div>

        <div className="mt-16 sm:mt-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose Our AI Solution?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-4">🔬</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                AI-Powered Detection
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Advanced machine learning algorithms trained on thousands of crop images 
                for accurate disease identification.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Instant Results
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Get disease analysis and treatment recommendations in seconds. 
                No waiting, no complicated processes.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Mobile Friendly
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Designed for farmers on the go. Works perfectly on smartphones 
                and tablets for field use.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-20 bg-white rounded-2xl p-8 sm:p-12 shadow-lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-green-600 mb-2">95%</div>
              <div className="text-gray-600 text-sm sm:text-base">Accuracy Rate</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-green-600 mb-2">6</div>
              <div className="text-gray-600 text-sm sm:text-base">Disease Types</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-green-600 mb-2">&lt;3s</div>
              <div className="text-gray-600 text-sm sm:text-base">Analysis Time</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-green-600 mb-2">24/7</div>
              <div className="text-gray-600 text-sm sm:text-base">Available</div>
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-12">
            How It Works
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">1️⃣</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload Image</h3>
              <p className="text-gray-600">Take a clear photo of the affected crop area</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">2️⃣</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Analysis</h3>
              <p className="text-gray-600">Our AI analyzes the image for disease patterns</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">3️⃣</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Get Results</h3>
              <p className="text-gray-600">Receive diagnosis and treatment recommendations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
