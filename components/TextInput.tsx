import React, { ChangeEvent } from 'react';
import { FileText } from 'lucide-react';

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
}

const TextInput: React.FC<TextInputProps> = ({ value, onChange }) => {
  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-3 text-slate-700 font-semibold">
        <FileText className="w-5 h-5" />
        <h2>Original Text</h2>
      </div>
      <div className="relative flex-grow">
        <textarea
          className="w-full h-64 md:h-96 p-4 rounded-xl border border-slate-300 bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all resize-none shadow-sm text-slate-700 leading-relaxed"
          placeholder="Paste your text, article, or document here to summarize..."
          value={value}
          onChange={handleChange}
          spellCheck={false}
        />
        <div className="absolute bottom-3 right-4 text-xs text-slate-400 font-medium bg-white/80 px-2 py-1 rounded">
          {value.length} chars
        </div>
      </div>
    </div>
  );
};

export default TextInput;