import { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle, Home, BookOpen, Settings, Mail, Users, TrendingUp } from 'lucide-react';

// Home Page Component
function HomePage({ onStartGuide }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Welcome to EasyPortal Guide
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Master EasyPortals with our comprehensive step-by-step tutorial
          </p>
          <button
            onClick={onStartGuide}
            className="px-8 py-4 bg-indigo-600 text-white text-lg font-semibold rounded-lg hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl"
          >
            Start Learning Now →
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomePage

