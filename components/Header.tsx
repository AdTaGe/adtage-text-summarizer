import React from 'react';
import { Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="mb-8 text-center sm:text-left border-b border-slate-200 pb-6">
      <div className="flex items-center justify-center sm:justify-start gap-3 mb-2">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          AdTaGe Text Summarizer
        </h1>
      </div>
      <p className="text-slate-500 text-lg max-w-2xl">
        A fast and clean extractive summarizer that runs entirely in your browser — built by AdTaGe.
      </p>
    </header>
  );
};

export default Header;