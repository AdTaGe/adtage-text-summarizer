import React from 'react';
import { BarChart2, Hash, Zap, Tag } from 'lucide-react';
import { SummaryResult } from '../types';

interface StatsPanelProps {
  stats: SummaryResult | null;
}

const StatsPanel: React.FC<StatsPanelProps> = ({ stats }) => {
  if (!stats) return null;

  const reduction = Math.round(
    ((stats.originalSentenceCount - stats.summarySentenceCount) / stats.originalSentenceCount) * 100
  );

  return (
    <div className="mt-8 border-t border-slate-200 pt-8">
      <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
        <BarChart2 className="w-5 h-5 text-indigo-600" />
        Analysis Statistics
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Sentences Metric */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500 mb-1 text-sm">
            <Hash className="w-4 h-4" />
            <span>Sentences</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-bold text-slate-900">{stats.summarySentenceCount}</span>
            <span className="text-sm text-slate-400 mb-1">/ {stats.originalSentenceCount}</span>
          </div>
        </div>

        {/* Reduction Rate Metric */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500 mb-1 text-sm">
            <Zap className="w-4 h-4" />
            <span>Reduction</span>
          </div>
          <div className="text-2xl font-bold text-green-600">
            {isNaN(reduction) ? 0 : reduction}%
          </div>
        </div>

        {/* Processing Time Metric */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500 mb-1 text-sm">
            <BarChart2 className="w-4 h-4" />
            <span>Time</span>
          </div>
          <div className="text-2xl font-bold text-indigo-600">
            {stats.processingTimeMs.toFixed(1)}<span className="text-sm font-normal text-slate-500 ml-1">ms</span>
          </div>
        </div>

        {/* Keywords Metric */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 text-slate-500 mb-2 text-sm">
            <Tag className="w-4 h-4" />
            <span>Top Keywords</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {stats.topKeywords.length > 0 ? (
              stats.topKeywords.slice(0, 3).map((k, idx) => (
                <span key={idx} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs font-medium border border-slate-200">
                  {k.word}
                </span>
              ))
            ) : (
              <span className="text-slate-400 text-xs italic">N/A</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsPanel;