import React from 'react';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500 rounded-full mb-6 shadow-lg">
          <span className="text-3xl text-white">🌱</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          About AgriLens
        </h1>
        <p className="text-lg text-gray-600">
          Empowering farmers with AI-powered crop health solutions
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
          <span className="text-2xl mr-3">🎯</span>
          Our Mission
        </h2>
        <p className="text-gray-700 leading-relaxed text-lg">
          To revolutionize agriculture by providing farmers with instant, accurate crop disease detection 
          using cutting-edge artificial intelligence. We believe every farmer deserves access to advanced 
          diagnostic tools that can help protect their crops and increase yields.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <span className="text-2xl mr-3">🔬</span>
          How Our AI Works
        </h2>
        <div className="space-y-6">
          <div className="flex items-start">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
              <span className="text-xl">🧠</span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Deep Learning Model</h3>
              <p className="text-gray-700">
                Our convolutional neural network has been trained on thousands of crop images 
                to recognize patterns and symptoms of various plant diseases.
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
              <span className="text-xl">📊</span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Image Analysis</h3>
              <p className="text-gray-700">
                When you upload an image, our AI analyzes leaf patterns, discoloration, 
                spots, and other visual indicators to identify potential diseases.
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
              <span className="text-xl">💊</span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Treatment Recommendations</h3>
              <p className="text-gray-700">
                Based on the diagnosis, we provide specific treatment recommendations 
                and prevention strategies to help you manage the identified conditions.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <span className="text-2xl mr-3">🦠</span>
          Supported Disease Types
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center p-4 bg-green-50 rounded-xl">
            <span className="text-2xl mr-3">✅</span>
            <div>
              <h3 className="font-semibold text-gray-900">Healthy Plants</h3>
              <p className="text-sm text-gray-600">No disease detected</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-red-50 rounded-xl">
            <span className="text-2xl mr-3">🦠</span>
            <div>
              <h3 className="font-semibold text-gray-900">Bacterial Blight</h3>
              <p className="text-sm text-gray-600">Bacterial infection</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-yellow-50 rounded-xl">
            <span className="text-2xl mr-3">🍃</span>
            <div>
              <h3 className="font-semibold text-gray-900">Leaf Spot</h3>
              <p className="text-sm text-gray-600">Fungal leaf disease</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-gray-50 rounded-xl">
            <span className="text-2xl mr-3">⚪</span>
            <div>
              <h3 className="font-semibold text-gray-900">Powdery Mildew</h3>
              <p className="text-sm text-gray-600">Fungal infection</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-orange-50 rounded-xl">
            <span className="text-2xl mr-3">🟤</span>
            <div>
              <h3 className="font-semibold text-gray-900">Rust Disease</h3>
              <p className="text-sm text-gray-600">Fungal rust infection</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-blue-50 rounded-xl">
            <span className="text-2xl mr-3">🌿</span>
            <div>
              <h3 className="font-semibold text-gray-900">Mosaic Virus</h3>
              <p className="text-sm text-gray-600">Viral infection</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <span className="text-2xl mr-3">⭐</span>
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center">
              <span className="text-green-500 text-xl mr-3">✓</span>
              <span className="text-gray-700">Instant AI-powered analysis</span>
            </div>
            <div className="flex items-center">
              <span className="text-green-500 text-xl mr-3">✓</span>
              <span className="text-gray-700">95%+ accuracy rate</span>
            </div>
            <div className="flex items-center">
              <span className="text-green-500 text-xl mr-3">✓</span>
              <span className="text-gray-700">Mobile-friendly interface</span>
            </div>
            <div className="flex items-center">
              <span className="text-green-500 text-xl mr-3">✓</span>
              <span className="text-gray-700">Treatment recommendations</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center">
              <span className="text-green-500 text-xl mr-3">✓</span>
              <span className="text-gray-700">Prediction history tracking</span>
            </div>
            <div className="flex items-center">
              <span className="text-green-500 text-xl mr-3">✓</span>
              <span className="text-gray-700">Free to use</span>
            </div>
            <div className="flex items-center">
              <span className="text-green-500 text-xl mr-3">✓</span>
              <span className="text-gray-700">No registration required</span>
            </div>
            <div className="flex items-center">
              <span className="text-green-500 text-xl mr-3">✓</span>
              <span className="text-gray-700">Works offline after loading</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <span className="text-2xl mr-3">⚙️</span>
          Technology Stack
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-4 bg-blue-50 rounded-xl">
            <div className="text-2xl mb-2">⚛️</div>
            <div className="font-semibold text-gray-900">React</div>
            <div className="text-sm text-gray-600">Frontend</div>
          </div>
          <div className="p-4 bg-green-50 rounded-xl">
            <div className="text-2xl mb-2">🟢</div>
            <div className="font-semibold text-gray-900">Node.js</div>
            <div className="text-sm text-gray-600">Backend</div>
          </div>
          <div className="p-4 bg-yellow-50 rounded-xl">
            <div className="text-2xl mb-2">🐍</div>
            <div className="font-semibold text-gray-900">Python</div>
            <div className="text-sm text-gray-600">AI Service</div>
          </div>
          <div className="p-4 bg-purple-50 rounded-xl">
            <div className="text-2xl mb-2">🧠</div>
            <div className="font-semibold text-gray-900">TensorFlow</div>
            <div className="text-sm text-gray-600">ML Model</div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl shadow-lg p-6 sm:p-8 text-white text-center">
        <h2 className="text-2xl font-bold mb-4">Get Started Today</h2>
        <p className="text-green-100 mb-6">
          Ready to protect your crops with AI? Start analyzing your plants now!
        </p>
        <a
          href="/upload"
          className="inline-flex items-center px-6 py-3 bg-white text-green-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
        >
          <span className="mr-2">📸</span>
          Upload Your First Image
        </a>
      </div>
    </div>
  );
};

export default About;
