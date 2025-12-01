import React, { useState } from 'react';
import { DATA } from './data';
import { AppMode } from './types';
import Flashcard from './components/Flashcard';
import Quiz from './components/Quiz';
import AITutor from './components/AITutor';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.HOME);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isTutorOpen, setIsTutorOpen] = useState(false);

  const handleNextCard = () => {
    setCurrentCardIndex((prev) => (prev + 1) % DATA.length);
  };

  const handlePrevCard = () => {
    setCurrentCardIndex((prev) => (prev - 1 + DATA.length) % DATA.length);
  };

  const renderHome = () => (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-in fade-in duration-500">
      <div className="space-y-2">
        <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 pb-2">
          CS Concept Master
        </h1>
        <p className="text-gray-500 text-lg md:text-xl max-w-xl mx-auto">
          Master computer science terminology through interactive flashcards and AI-powered quizzes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-lg">
        <button
          onClick={() => setMode(AppMode.STUDY)}
          className="group relative bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col items-center gap-4 overflow-hidden"
        >
          <div className="absolute inset-0 bg-indigo-50 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
          <div className="relative z-10 w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-2xl mb-2 group-hover:scale-110 transition-transform">
            <i className="fa-solid fa-layer-group"></i>
          </div>
          <div className="relative z-10">
            <h3 className="text-xl font-bold text-gray-800">Flashcards</h3>
            <p className="text-gray-500 text-sm mt-1">Review {DATA.length} concepts</p>
          </div>
        </button>

        <button
          onClick={() => setMode(AppMode.QUIZ)}
          className="group relative bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col items-center gap-4 overflow-hidden"
        >
          <div className="absolute inset-0 bg-purple-50 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
          <div className="relative z-10 w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 text-2xl mb-2 group-hover:scale-110 transition-transform">
            <i className="fa-solid fa-clipboard-question"></i>
          </div>
          <div className="relative z-10">
            <h3 className="text-xl font-bold text-gray-800">Quiz Mode</h3>
            <p className="text-gray-500 text-sm mt-1">Test your knowledge</p>
          </div>
        </button>
      </div>

      <div className="pt-8 text-gray-400 text-sm">
        <p>Contains {DATA.length} definitions covering OS, Hardware, Network, and more.</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Navbar */}
      <nav className="w-full bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div 
              className="flex items-center gap-2 cursor-pointer" 
              onClick={() => setMode(AppMode.HOME)}
            >
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
                CS
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900 hidden sm:block">Concept Master</span>
            </div>
            
            {mode === AppMode.STUDY && (
              <div className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {currentCardIndex + 1} / {DATA.length}
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col items-center">
        {mode === AppMode.HOME && renderHome()}
        
        {mode === AppMode.STUDY && (
          <div className="w-full animate-in fade-in duration-300">
             <div className="flex justify-between items-center mb-8 max-w-2xl mx-auto">
                <button 
                  onClick={() => setMode(AppMode.HOME)}
                  className="text-gray-400 hover:text-gray-600 transition flex items-center gap-2 text-sm font-medium"
                >
                  <i className="fa-solid fa-arrow-left"></i> Back to Home
                </button>
                <div className="text-indigo-600 font-bold uppercase tracking-wider text-sm">Study Mode</div>
             </div>
             
             <Flashcard 
                data={DATA[currentCardIndex]} 
                onNext={handleNextCard} 
                onPrev={handlePrevCard}
                onAskAI={() => setIsTutorOpen(true)}
             />

             <div className="mt-12 text-center">
               <p className="text-gray-400 text-sm">Tip: Click the card to flip it.</p>
             </div>
          </div>
        )}

        {mode === AppMode.QUIZ && (
           <div className="w-full animate-in fade-in duration-300">
              <Quiz onExit={() => setMode(AppMode.HOME)} />
           </div>
        )}
      </main>

      {/* AI Tutor Modal */}
      <AITutor 
        isOpen={isTutorOpen} 
        onClose={() => setIsTutorOpen(false)} 
        question={DATA[currentCardIndex].question}
        answer={DATA[currentCardIndex].answer}
      />
    </div>
  );
};

export default App;