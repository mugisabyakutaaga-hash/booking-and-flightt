
import React, { useState } from 'react';
import { ViewMode } from './types';
import Home from './pages/SmartServe/Home';
import AeroOpsDashboard from './pages/AeroOps/Dashboard';
import Chatbot from './components/SmartServe/Chatbot';
import { Layers, Monitor, Smartphone } from 'lucide-react';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.AERO_OPS);

  return (
    <div className="relative h-screen">
      {/* Platform Switcher - Floating Tab for Demo */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] bg-white/90 backdrop-blur shadow-2xl rounded-full p-1 border border-gray-200 flex space-x-1">
        <button 
          onClick={() => setViewMode(ViewMode.AERO_OPS)}
          className={`flex items-center space-x-2 px-6 py-2 rounded-full transition-all ${
            viewMode === ViewMode.AERO_OPS 
            ? 'bg-[#2C2C2C] text-white shadow-lg' 
            : 'text-gray-500 hover:bg-gray-100'
          }`}
        >
          <Monitor size={16} />
          <span className="text-xs font-bold uppercase tracking-widest">AeroOps (Internal)</span>
        </button>
        <button 
          onClick={() => setViewMode(ViewMode.SMART_SERVE)}
          className={`flex items-center space-x-2 px-6 py-2 rounded-full transition-all ${
            viewMode === ViewMode.SMART_SERVE 
            ? 'bg-[#C8102E] text-white shadow-lg' 
            : 'text-gray-500 hover:bg-gray-100'
          }`}
        >
          <Smartphone size={16} />
          <span className="text-xs font-bold uppercase tracking-widest">SmartServe (Customer)</span>
        </button>
      </div>

      {/* Conditional Rendering based on ViewMode */}
      <div className="h-full">
        {viewMode === ViewMode.AERO_OPS ? (
          <AeroOpsDashboard />
        ) : (
          <div className="bg-[#F5F5F5] h-full overflow-y-auto">
            <Home />
            <Chatbot />
          </div>
        )}
      </div>

      {/* Global Skeleton Overlay for simulated "Low Bandwidth" Loading if needed */}
      {/* This could be extended for a realistic UX demonstration */}
    </div>
  );
};

export default App;
