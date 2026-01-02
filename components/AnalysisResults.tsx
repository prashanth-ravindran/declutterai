import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Sparkles, RefreshCw, MessageCircle, ArrowRight } from 'lucide-react';

interface AnalysisResultsProps {
  imagePreviewUrl: string;
  analysisText: string;
  onReset: () => void;
  onOpenChat: () => void;
}

const AnalysisResults: React.FC<AnalysisResultsProps> = ({ 
  imagePreviewUrl, 
  analysisText, 
  onReset,
  onOpenChat
}) => {
  return (
    <>
    <style>{`
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .animate-enter {
        animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        opacity: 0;
      }
      /* Custom list styling */
      .prose ul > li {
        position: relative;
        padding-left: 1.5em;
      }
      .prose ul > li::before {
        content: '';
        position: absolute;
        left: 0.25em;
        top: 0.6em;
        width: 0.4em;
        height: 0.4em;
        background-color: #0d9488; /* teal-600 */
        border-radius: 50%;
      }
    `}</style>
    <div className="w-full max-w-7xl mx-auto mt-8 pb-24 px-4 sm:px-6">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        
        {/* Left Column: Image & Actions - Sticky on Desktop */}
        <div className="lg:col-span-5 lg:sticky lg:top-8 flex flex-col gap-6 animate-enter" style={{ animationDelay: '0ms' }}>
          
          {/* Image Card */}
          <div className="group relative rounded-[2rem] overflow-hidden bg-white shadow-2xl shadow-stone-200/50 ring-4 ring-white transition-transform duration-700 hover:scale-[1.01]">
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"/>
            <img 
              src={imagePreviewUrl} 
              alt="Room Analysis" 
              className="w-full h-auto object-cover aspect-[4/5] sm:aspect-auto lg:aspect-[3/4]"
            />
          </div>
          
          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={onReset}
              className="flex items-center justify-center gap-2 py-4 px-6 rounded-2xl border border-stone-200 bg-white text-stone-600 hover:bg-stone-50 hover:border-stone-300 hover:text-stone-900 transition-all duration-300 font-semibold text-sm shadow-sm hover:shadow-md group"
            >
              <RefreshCw className="w-4 h-4 text-stone-400 group-hover:text-stone-800 group-hover:-rotate-180 transition-all duration-500" />
              <span>Scan Again</span>
            </button>
            <button
              onClick={onOpenChat}
              className="flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-stone-900 text-white hover:bg-stone-800 hover:-translate-y-0.5 transition-all duration-300 font-semibold text-sm shadow-xl shadow-stone-900/20 group"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Discuss</span>
              <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
            </button>
          </div>
        </div>

        {/* Right Column: AI Analysis Content */}
        <div className="lg:col-span-7 animate-enter" style={{ animationDelay: '150ms' }}>
          <div className="bg-white/70 backdrop-blur-md rounded-[2.5rem] p-8 lg:p-12 shadow-sm border border-white/50">
            
            {/* Header */}
            <div className="flex items-start gap-5 mb-10 pb-8 border-b border-stone-100/80">
              <div className="relative flex-shrink-0">
                <div className="absolute inset-0 bg-teal-300 blur-xl opacity-30 rounded-full animate-pulse"></div>
                <div className="relative p-3.5 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl shadow-lg shadow-teal-500/20">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="mt-1">
                <h2 className="text-3xl font-bold text-stone-900 tracking-tight leading-tight">Your Declutter Plan</h2>
                <p className="text-stone-500 text-sm font-medium mt-1.5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
                  AI-Powered Analysis
                </p>
              </div>
            </div>
            
            {/* Markdown Content */}
            <div className="prose prose-stone prose-lg max-w-none prose-headings:font-bold prose-h1:text-teal-900 prose-h2:text-teal-800 prose-p:text-stone-600 prose-li:text-stone-600">
              <ReactMarkdown
                 components={{
                  h1: ({node, ...props}) => <h3 className="text-2xl text-teal-900 mt-10 mb-5 pb-2 border-b border-stone-100" {...props} />,
                  h2: ({node, ...props}) => <h3 className="text-xl text-stone-800 mt-8 mb-4" {...props} />,
                  h3: ({node, ...props}) => <h4 className="text-lg text-teal-700 mt-6 mb-3 uppercase tracking-wider text-xs font-bold" {...props} />,
                  ul: ({node, ...props}) => <ul className="list-none space-y-3 mb-6 ml-0 pl-0" {...props} />,
                  ol: ({node, ...props}) => <ol className="list-decimal list-outside ml-6 space-y-3 mb-6 text-stone-700 marker:text-teal-600 marker:font-bold" {...props} />,
                  li: ({node, ...props}) => <li className="leading-relaxed" {...props} />,
                  strong: ({node, ...props}) => <span className="font-semibold text-teal-800 bg-teal-50/80 px-1.5 py-0.5 rounded-md mx-0.5" {...props} />,
                  p: ({node, ...props}) => <p className="mb-5 leading-relaxed text-stone-600" {...props} />,
                  blockquote: ({node, ...props}) => (
                    <div className="my-8 relative pl-6">
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-teal-400 to-teal-100 rounded-full"></div>
                      <blockquote className="italic text-stone-700 text-lg font-medium" {...props} />
                    </div>
                  )
                }}
              >
                {analysisText}
              </ReactMarkdown>
            </div>
          </div>
        </div>

      </div>
    </div>
    </>
  );
};

export default AnalysisResults;
