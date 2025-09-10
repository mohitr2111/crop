import React from 'react';

const Navigation = ({ activeTab, setActiveTab, hasResult, historyCount }) => {
  const tabs = [
    {
      id: 'upload',
      name: 'Upload Image',
      icon: '📸',
      description: 'Analyze new crop',
      disabled: false
    },
    {
      id: 'result',
      name: 'Results',
      icon: '📊',
      description: 'View analysis',
      disabled: !hasResult,
      badge: hasResult ? '1' : null
    },
    {
      id: 'history',
      name: 'History',
      icon: '📋',
      description: 'Past predictions',
      disabled: false,
      badge: historyCount > 0 ? historyCount.toString() : null
    }
  ];

  return (
    <div className="flex justify-center mb-12">
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-2">
        <div className="flex space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => !tab.disabled && setActiveTab(tab.id)}
              disabled={tab.disabled}
              className={`
                relative px-6 py-4 rounded-xl font-semibold transition-all duration-300 transform
                ${activeTab === tab.id
                  ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-lg scale-105'
                  : tab.disabled
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 hover:scale-102'
                }
                ${!tab.disabled ? 'hover:shadow-md' : ''}
              `}
            >
              <div className="flex items-center space-x-3">
                <span className="text-xl">{tab.icon}</span>
                <div className="text-left">
                  <div className="font-semibold">{tab.name}</div>
                  <div className={`text-xs ${
                    activeTab === tab.id ? 'text-emerald-100' : 'text-gray-500'
                  }`}>
                    {tab.description}
                  </div>
                </div>
              </div>
              
              {tab.badge && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg animate-pulse">
                  {tab.badge}
                </div>
              )}
              
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1 w-2 h-2 bg-white rounded-full shadow-lg"></div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Navigation;
