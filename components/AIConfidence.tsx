
import React from 'react';

interface AIConfidenceProps {
  score: number;
  label?: string;
}

const AIConfidence: React.FC<AIConfidenceProps> = ({ score, label = "AI Confidence" }) => {
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex items-center space-x-2 bg-white/10 p-2 rounded-full border border-white/20">
      <div className="relative w-10 h-10">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="20"
            cy="20"
            r={radius}
            fill="transparent"
            stroke="#e2e8f0"
            strokeWidth="3"
          />
          <circle
            cx="20"
            cy="20"
            r={radius}
            fill="transparent"
            stroke="url(#ai-gradient)"
            strokeWidth="3"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="ai-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gray-800">
          {score}%
        </span>
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">{label}</span>
      </div>
    </div>
  );
};

export default AIConfidence;
