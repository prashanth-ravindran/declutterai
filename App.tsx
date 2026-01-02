import React, { useState } from 'react';
import { AnalysisState } from './types';
import ImageUploader from './components/ImageUploader';
import AnalysisResults from './components/AnalysisResults';
import ChatAssistant from './components/ChatAssistant';
import { analyzeRoomImage, fileToBase64 } from './services/geminiService';
import { Sparkles, MessageSquare } from 'lucide-react';

const App: React.FC = () => {
  const [analysis, setAnalysis] = useState<AnalysisState>({
    isAnalyzing: false,
    result: null,
    error: null,
    imagePreviewUrl: null,
    imageData: null,
    mimeType: null,
  });

  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleImageSelected = async (file: File) => {
    // Preview setup
    const previewUrl = URL.createObjectURL(file);
    
    setAnalysis({
      isAnalyzing: true,
      result: null,
      error: null,
      imagePreviewUrl: previewUrl,
      imageData: null,
      mimeType: file.type,
    });

    try {
      const base64 = await fileToBase64(file);
      
      // Update state with base64 for potential future use (though we send it immediately)
      setAnalysis(prev => ({ ...prev, imageData: base64 }));

      // Call API
      const resultText = await analyzeRoomImage(base64, file.type);

      setAnalysis(prev => ({
        ...prev,
        isAnalyzing: false,
        result: resultText,
      }));
    } catch (err: any) {
      console.error(err);
      setAnalysis(prev => ({
        ...prev,
        isAnalyzing: false,
        error: "Sorry, we couldn't analyze that image. Please try again with a clear photo.",
      }));
    }
  };

  const handleReset = () => {
    setAnalysis({
      isAnalyzing: false,
      result: null,
      error: null,
      imagePreviewUrl: null,
      imageData: null,
      mimeType: null,
    });
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-teal-50 to-stone-50 z-0"></div>

      {/* Navigation / Header */}
      <header className="relative z-10 container mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-teal-600 p-2 rounded-lg">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-stone-800 tracking-tight">DeclutterAI</h1>
        </div>
        
        {/* Only show floating chat toggle if we aren't in the empty state or if we just want it always accessible */}
        <button 
          onClick={() => setIsChatOpen(true)}
          className="flex items-center gap-2 text-stone-600 hover:text-teal-700 font-medium transition-colors"
        >
          <MessageSquare className="w-5 h-5" />
          <span className="hidden sm:inline">Ask Assistant</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 container mx-auto px-6 pb-12 overflow-y-auto">
        
        {/* Intro Text (only show if no result) */}
        {!analysis.result && !analysis.isAnalyzing && !analysis.imagePreviewUrl && (
          <div className="text-center max-w-2xl mx-auto mt-12 mb-12">
            <h2 className="text-4xl font-bold text-stone-800 mb-4 leading-tight">
              Transform your space from <br/>
              <span className="text-teal-600">cluttered</span> to <span className="text-teal-600">calm</span>.
            </h2>
            <p className="text-lg text-stone-500">
              Upload a photo of any messy room. Our AI will analyze the clutter and create a personalized step-by-step organization plan just for you.
            </p>
          </div>
        )}

        {/* Upload Area (Hidden if analysis is complete, shown if idle or analyzing) */}
        {(!analysis.result && !analysis.error) && (
            <ImageUploader 
              onImageSelected={handleImageSelected} 
              isAnalyzing={analysis.isAnalyzing}
            />
        )}

        {/* Error State */}
        {analysis.error && (
           <div className="max-w-xl mx-auto mt-8 p-6 bg-red-50 border border-red-200 rounded-xl text-center">
             <p className="text-red-700 mb-4">{analysis.error}</p>
             <button 
               onClick={handleReset}
               className="text-sm font-medium text-red-600 hover:text-red-800 underline"
             >
               Try again
             </button>
           </div>
        )}

        {/* Results View */}
        {analysis.result && analysis.imagePreviewUrl && (
          <AnalysisResults 
            imagePreviewUrl={analysis.imagePreviewUrl}
            analysisText={analysis.result}
            onReset={handleReset}
            onOpenChat={() => setIsChatOpen(true)}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-stone-400 text-sm">
        <p>&copy; {new Date().getFullYear()} DeclutterAI. Powered by Gemini.</p>
      </footer>

      {/* Chat Drawer */}
      <ChatAssistant 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)}
        analysisContext={analysis.result}
      />

      {/* Overlay when chat is open on mobile */}
      {isChatOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          onClick={() => setIsChatOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default App;
