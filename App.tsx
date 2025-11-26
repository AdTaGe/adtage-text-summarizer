import React, { useState } from 'react';
import Header from './components/Header';
import TextInput from './components/TextInput';
import Controls from './components/Controls';
import SummaryOutput from './components/SummaryOutput';
import StatsPanel from './components/StatsPanel';
import { summarizeText } from './utils/summarize';
import { SummaryLength, SummaryResult } from './types';

function App() {
  const [inputText, setInputText] = useState<string>('');
  const [summaryLevel, setSummaryLevel] = useState<SummaryLength>('medium');
  const [summaryResult, setSummaryResult] = useState<SummaryResult | null>(null);

  const handleSummarize = () => {
    if (!inputText.trim()) return;

    // Run the pure JS algorithm
    const result = summarizeText(inputText, { summaryLevel });
    setSummaryResult(result);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <Header />
        
        <Controls 
          summaryLevel={summaryLevel} 
          setSummaryLevel={setSummaryLevel} 
          onSummarize={handleSummarize}
          isTextEmpty={!inputText.trim()}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="h-full">
            <TextInput value={inputText} onChange={setInputText} />
          </section>
          
          <section className="h-full">
            <SummaryOutput summary={summaryResult?.summary || ''} />
          </section>
        </div>

        <StatsPanel stats={summaryResult} />

        <footer className="mt-12 text-center text-slate-400 text-sm">
          © 2025 AdTaGe — All rights reserved.
        </footer>
      </div>
    </div>
  );
}

export default App;