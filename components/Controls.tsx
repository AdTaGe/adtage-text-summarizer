import React from 'react';
import { Settings2, ArrowRight } from 'lucide-react';
import { SummaryLength } from '../types';

interface ControlsProps {
  summaryLevel: SummaryLength;
  setSummaryLevel: (level: SummaryLength) => void;
  onSummarize: () => void;
  isTextEmpty: boolean;
}

const Controls: React.FC<ControlsProps> = ({ 
  summaryLevel, 
  setSummaryLevel, 
  onSummarize,
  isTextEmpty 
}) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm gap-4 mb-6">
      
      <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
        <div className="flex items-center gap-2 text-slate-600">
          <Settings2 className="w-5 h-5" />
          <span className="font-medium">Summary Length:</span>
        </div>
        
        <div className="flex bg-slate-100 p-1 rounded-lg">
          {(['short', 'medium', 'long'] as SummaryLength[]).map((level) => (
            <button
              key={level}
              onClick={() => setSummaryLevel(level)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                summaryLevel === level
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onSummarize}
        disabled={isTextEmpty}
        className={`w-full md:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-bold text-white transition-all transform active:scale-95 ${
          isTextEmpty
            ? 'bg-slate-300 cursor-not-allowed'
            : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-indigo-500/30'
        }`}
      >
        Summarize
        <ArrowRight className="w-4 h-4" />
      </button>

    </div>
  );
};

export default Controls;