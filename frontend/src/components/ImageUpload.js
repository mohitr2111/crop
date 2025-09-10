import React, { useState, useRef } from 'react';

const ImageUpload = ({ onImageUpload, loading }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [imageInfo, setImageInfo] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageSelect = (file) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      
      const img = new Image();
      img.onload = () => {
        setImageInfo({
          name: file.name,
          size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
          dimensions: `${img.width} × ${img.height}`,
          type: file.type
        });
      };
      img.src = url;
    } else {
      alert('Please select a valid image file (JPG, PNG, GIF, etc.)');
    }
  };

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    handleImageSelect(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageSelect(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = () => {
    if (selectedImage) {
      onImageUpload(selectedImage);
    }
  };

  const resetUpload = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    setImageInfo(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 p-8 lg:p-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl mb-4 shadow-lg">
          <span className="text-2xl text-white">📸</span>
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
          Upload Crop Image
        </h2>
        <p className="text-gray-600">Get instant AI-powered disease analysis</p>
      </div>

      {!previewUrl ? (
        <div
          className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 transform ${
            dragActive
              ? 'border-emerald-500 bg-emerald-50 scale-105 shadow-lg'
              : 'border-gray-300 hover:border-emerald-400 hover:bg-emerald-25 hover:scale-102'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="relative mb-6">
            <div className={`text-6xl transition-transform duration-300 ${dragActive ? 'scale-110' : ''}`}>
              📤
            </div>
            {dragActive && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 border-4 border-emerald-400 border-dashed rounded-full animate-spin"></div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xl font-semibold text-gray-700 mb-2">
                {dragActive ? 'Drop your image here!' : 'Drag and drop your crop image'}
              </p>
              <p className="text-gray-500 mb-6">or click to browse files</p>
              
              <button
                onClick={() => fileInputRef.current?.click()}
                className="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-700 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="relative flex items-center space-x-2">
                  <span>📁</span>
                  <span>Choose File</span>
                </span>
              </button>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-4 mt-6">
              <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <span className="text-green-500">✓</span>
                  <span>JPG, PNG, GIF</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-green-500">✓</span>
                  <span>Max 10MB</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-green-500">✓</span>
                  <span>High Quality</span>
                </div>
              </div>
            </div>
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            className="hidden"
          />
        </div>
      ) : (
        <div className="space-y-8">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 shadow-inner">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-800">Image Preview</h3>
              <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                Ready for Analysis
              </div>
            </div>
            
            <div className="relative group">
              <img
                src={previewUrl}
                alt="Selected crop"
                className="w-full max-h-96 object-contain rounded-xl shadow-lg transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-xl transition-colors duration-300"></div>
            </div>

            {imageInfo && (
              <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-lg p-3 text-center shadow-sm">
                  <div className="text-xs text-gray-500 mb-1">File Name</div>
                  <div className="font-medium text-gray-800 truncate" title={imageInfo.name}>
                    {imageInfo.name}
                  </div>
                </div>
                <div className="bg-white rounded-lg p-3 text-center shadow-sm">
                  <div className="text-xs text-gray-500 mb-1">Size</div>
                  <div className="font-medium text-gray-800">{imageInfo.size}</div>
                </div>
                <div className="bg-white rounded-lg p-3 text-center shadow-sm">
                  <div className="text-xs text-gray-500 mb-1">Dimensions</div>
                  <div className="font-medium text-gray-800">{imageInfo.dimensions}</div>
                </div>
                <div className="bg-white rounded-lg p-3 text-center shadow-sm">
                  <div className="text-xs text-gray-500 mb-1">Format</div>
                  <div className="font-medium text-gray-800">{imageInfo.type.split('/')[1].toUpperCase()}</div>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={resetUpload}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 transform hover:scale-105"
              disabled={loading}
            >
              <span className="flex items-center justify-center space-x-2">
                <span>🔄</span>
                <span>Choose Different Image</span>
              </span>
            </button>
            
            <button
              onClick={handleUpload}
              disabled={loading}
              className="group relative px-8 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-700 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="relative flex items-center justify-center space-x-2">
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <span>🔍</span>
                    <span>Analyze Crop Disease</span>
                  </>
                )}
              </span>
            </button>
          </div>
        </div>
      )}

      <div className="mt-10 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center mr-3">
            <span className="text-white text-lg">💡</span>
          </div>
          <h3 className="text-xl font-semibold text-blue-900">Photography Tips</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <div className="font-medium text-blue-900">Good Lighting</div>
                <div className="text-blue-700 text-sm">Natural daylight works best</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <div className="font-medium text-blue-900">Clear Focus</div>
                <div className="text-blue-700 text-sm">Avoid blurry or shaky images</div>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <div className="font-medium text-blue-900">Close-up Shots</div>
                <div className="text-blue-700 text-sm">Focus on affected plant parts</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <div className="font-medium text-blue-900">Multiple Angles</div>
                <div className="text-blue-700 text-sm">Include various affected areas</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageUpload;
