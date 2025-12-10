import React, { useState } from 'react';
import { AnalysisResult } from '../types';
import { CopyIcon, CheckIcon } from './Icons';

interface ResultDisplayProps {
  result: AnalysisResult;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  const [copied, setCopied] = useState(false);

  // Construct the full formatted text for copying
  const fullContent = `Part 1: Rewritten Version
${result.transcription}

Part 2: YouTube Title (Japanese)
${result.youtubeTitle}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full animate-fade-in-up">
      <div className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-2xl ring-1 ring-slate-800">
        
        {/* Header with Global Copy Button */}
        <div className="bg-slate-800/80 px-6 py-4 border-b border-slate-700 flex justify-between items-center backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <span className="text-indigo-400">✨</span> Analysis Result
          </h3>
          <button
            onClick={handleCopy}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
              ${copied 
                ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'}
            `}
          >
            {copied ? <CheckIcon className="w-4 h-4" /> : <CopyIcon className="w-4 h-4" />}
            {copied ? 'Copied All' : 'Copy Result'}
          </button>
        </div>

        {/* Unified Content Display */}
        <div className="p-6 md:p-8 space-y-8 bg-slate-900/50">
          
          {/* Part 1 */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider border-l-2 border-indigo-500 pl-3">
              Part 1: Rewritten Version
            </h4>
            <div className="bg-slate-950 rounded-lg p-5 border border-slate-800/50 shadow-inner">
              <p className="whitespace-pre-wrap text-slate-300 leading-relaxed font-mono text-sm md:text-base">
                {result.transcription}
              </p>
            </div>
          </div>

          {/* Part 2 */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider border-l-2 border-pink-500 pl-3">
              Part 2: YouTube Title (Japanese)
            </h4>
            <div className="bg-slate-950 rounded-lg p-5 border border-slate-800/50 shadow-inner">
               <p className="text-lg md:text-xl font-bold text-white leading-relaxed">
                {result.youtubeTitle}
              </p>
              <div className="mt-3 flex justify-end">
                <span className={`text-xs px-2 py-1 rounded bg-slate-900 border ${result.youtubeTitle.length > 70 ? 'border-red-900 text-red-400' : 'border-slate-800 text-slate-500'}`}>
                   {result.youtubeTitle.length} characters (Target: 60-70)
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;