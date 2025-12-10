import React, { useState } from 'react';
import ImageUploader from './components/ImageUploader';
import ResultDisplay from './components/ResultDisplay';
import { analyzeImage } from './services/geminiService';
import { AnalysisResult, AppStatus } from './types';
import { SparklesIcon } from './components/Icons';

function App() {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = async (file: File) => {
    setStatus(AppStatus.ANALYZING);
    setResult(null);
    setError(null);

    try {
      const data = await analyzeImage(file);
      setResult(data);
      setStatus(AppStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong during analysis.");
      setStatus(AppStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col font-sans">
      {/* Header */}
      <header className="py-6 px-4 md:px-8 border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <div className="p-2 bg-indigo-600 rounded-lg">
             <SparklesIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">Pic2Title <span className="text-indigo-400">AI</span></h1>
            <p className="text-xs text-slate-500">Image OCR & Viral Title Generator</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Left Column: Upload */}
          <section className="space-y-6">
            <div className="prose prose-invert prose-sm">
                <h2 className="text-2xl font-bold text-white mb-2">Upload Image</h2>
                <p className="text-slate-400">
                    Upload any image containing text. Our AI will extract the content strictly and generate a sensational Japanese YouTube title for you.
                </p>
            </div>
            
            <ImageUploader 
                onImageSelect={handleImageSelect} 
                isLoading={status === AppStatus.ANALYZING} 
            />

            {status === AppStatus.ANALYZING && (
                <div className="flex flex-col items-center justify-center py-8 space-y-4 animate-pulse">
                    <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-indigo-400 font-medium">Reading text & crafting title...</p>
                </div>
            )}

            {status === AppStatus.ERROR && error && (
                <div className="p-4 bg-red-900/20 border border-red-800 rounded-lg text-red-200 text-sm">
                    <strong>Error:</strong> {error}
                </div>
            )}
          </section>

          {/* Right Column: Results */}
          <section className="min-h-[200px]">
             {status === AppStatus.SUCCESS && result ? (
                 <ResultDisplay result={result} />
             ) : (
                 status === AppStatus.IDLE && (
                     <div className="h-full flex items-center justify-center border border-slate-800 rounded-xl bg-slate-900/30 p-12 text-center text-slate-600">
                         <div>
                            <p className="mb-2 text-lg font-medium">No results yet</p>
                            <p className="text-sm">Upload an image to see the magic happen.</p>
                         </div>
                     </div>
                 )
             )}
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-slate-900 text-center text-slate-600 text-sm">
        <p>&copy; {new Date().getFullYear()} Pic2Title AI. Powered by Gemini 2.5 Flash.</p>
      </footer>
    </div>
  );
}

export default App;