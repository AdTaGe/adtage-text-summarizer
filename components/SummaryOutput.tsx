import React, { useState } from 'react';
import { AlignLeft, Copy, Check } from 'lucide-react';

interface SummaryOutputProps {
  summary: string;
}

const SummaryOutput: React.FC<SummaryOutputProps> = ({ summary }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!summary) return;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-slate-700 font-semibold">
          <AlignLeft className="w-5 h-5" />
          <h2>Summary Result</h2>
        </div>
        {summary && (
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-3 py-1 text-sm rounded-md border transition-colors ${
              copied 
                ? 'bg-green-50 border-green-200 text-green-700' 
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        )}
      </div>
      
      <div className="relative flex-grow">
        <div className={`w-full h-64 md:h-96 p-6 rounded-xl border transition-all overflow-y-auto leading-relaxed ${
          summary 
            ? 'bg-indigo-50 border-indigo-100 text-slate-800' 
            : 'bg-slate-50 border-slate-200 border-dashed text-slate-400 flex items-center justify-center'
        }`}>
          {summary ? (
            <p>{summary}</p>
          ) : (
            <div className="text-center">
              <p>Your summary will appear here...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SummaryOutput;