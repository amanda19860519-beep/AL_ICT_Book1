import React, { useState, useEffect } from 'react';
import { FlashcardData } from '../types';

interface FlashcardProps {
  data: FlashcardData;
  onNext: () => void;
  onPrev: () => void;
  onAskAI: () => void;
}

const Flashcard: React.FC<FlashcardProps> = ({ data, onNext, onPrev, onAskAI }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  // Reset flip state when data changes
  useEffect(() => {
    setIsFlipped(false);
  }, [data]);

  const handleFlip = () => setIsFlipped(!isFlipped);

  return (
    <div className="w-full max-w-2xl mx-auto h-[400px] perspective-1000 relative group">
      <div
        className={`w-full h-full relative transform-style-3d transition-transform duration-500 ease-in-out cursor-pointer ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
        onClick={handleFlip}
      >
        {/* Front Face */}
        <div className="absolute w-full h-full backface-hidden bg-white rounded-3xl shadow-xl border border-gray-100 p-8 flex flex-col justify-between items-center text-center">
          <div className="flex w-full justify-between text-gray-400 text-sm font-medium uppercase tracking-widest">
            <span>Question</span>
            <span><i className="fa-solid fa-rotate mr-2"></i>Click to Flip</span>
          </div>
          
          <div className="flex-grow flex items-center justify-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 leading-tight">
              {data.question}
            </h2>
          </div>

          <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
             <div className="h-full bg-indigo-500 w-1/3 opacity-20"></div>
          </div>
        </div>

        {/* Back Face */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-indigo-600 rounded-3xl shadow-xl p-8 flex flex-col justify-between items-center text-center text-white">
          <div className="flex w-full justify-between text-indigo-200 text-sm font-medium uppercase tracking-widest">
            <span>Answer</span>
            <span><i className="fa-solid fa-rotate mr-2"></i>Click to Flip</span>
          </div>

          <div className="flex-grow flex items-center justify-center">
            <h2 className="text-2xl md:text-3xl font-bold leading-tight">
              {data.answer}
            </h2>
          </div>

          <div className="flex gap-4 w-full z-10" onClick={(e) => e.stopPropagation()}>
             <button 
                onClick={onAskAI}
                className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white py-3 px-4 rounded-xl font-semibold transition flex items-center justify-center gap-2"
             >
               <i className="fa-solid fa-wand-magic-sparkles"></i> Explain
             </button>
          </div>
        </div>
      </div>

      {/* Navigation Controls (Outside the flip container to avoid rotation issues) */}
      <div className="absolute top-1/2 -left-4 md:-left-16 transform -translate-y-1/2">
        <button 
          onClick={onPrev}
          className="w-12 h-12 bg-white rounded-full shadow-lg text-gray-600 hover:text-indigo-600 hover:scale-110 transition flex items-center justify-center"
        >
          <i className="fa-solid fa-chevron-left text-xl"></i>
        </button>
      </div>

      <div className="absolute top-1/2 -right-4 md:-right-16 transform -translate-y-1/2">
        <button 
          onClick={onNext}
          className="w-12 h-12 bg-white rounded-full shadow-lg text-gray-600 hover:text-indigo-600 hover:scale-110 transition flex items-center justify-center"
        >
          <i className="fa-solid fa-chevron-right text-xl"></i>
        </button>
      </div>
    </div>
  );
};

export default Flashcard;