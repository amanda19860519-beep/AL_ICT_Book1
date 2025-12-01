import React, { useState, useEffect, useMemo } from 'react';
import { FlashcardData, QuizQuestion } from '../types';
import { DATA } from '../data';

interface QuizProps {
  onExit: () => void;
}

const Quiz: React.FC<QuizProps> = ({ onExit }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  // Initialize Quiz
  useEffect(() => {
    // Shuffle data and pick 10 questions
    const shuffled = [...DATA].sort(() => 0.5 - Math.random());
    const selectedRaw = shuffled.slice(0, 10);

    const quizQuestions: QuizQuestion[] = selectedRaw.map(q => {
      // Create distractors
      const distractors = DATA
        .filter(d => d.id !== q.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3)
        .map(d => d.answer);
      
      const options = [...distractors, q.answer].sort(() => 0.5 - Math.random());
      
      return {
        ...q,
        options
      };
    });

    setQuestions(quizQuestions);
  }, []);

  const handleOptionClick = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);

    if (option === questions[currentIndex].answer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  if (questions.length === 0) {
    return <div className="flex items-center justify-center h-64 text-gray-500">Loading quiz...</div>;
  }

  if (showResult) {
    return (
      <div className="max-w-xl mx-auto bg-white rounded-3xl shadow-xl p-8 text-center animate-in zoom-in duration-300">
        <div className="mb-6">
          <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fa-solid fa-trophy text-4xl text-yellow-500"></i>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Quiz Complete!</h2>
          <p className="text-gray-500">You scored</p>
          <div className="text-5xl font-black text-indigo-600 my-4">{score} / {questions.length}</div>
        </div>
        
        <div className="flex gap-4 justify-center">
            <button 
                onClick={onExit}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-xl transition"
            >
                Back to Home
            </button>
             <button 
                onClick={() => window.location.reload()} // Simple way to reset state completely
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition shadow-lg shadow-indigo-200"
            >
                Try Again
            </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto w-full">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 px-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-indigo-600">Q{currentIndex + 1}</span>
          <span className="text-gray-400 font-medium">/ {questions.length}</span>
        </div>
        <button onClick={onExit} className="text-gray-400 hover:text-red-500 transition">
          <i className="fa-solid fa-times-circle text-xl"></i>
        </button>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-gray-200 rounded-full mb-8 overflow-hidden">
        <div 
            className="h-full bg-indigo-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-3xl shadow-lg p-6 md:p-10 mb-6">
        <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-8 leading-snug">
          {currentQuestion.question}
        </h3>

        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            let btnClass = "w-full text-left p-4 rounded-xl border-2 transition font-medium flex justify-between items-center group ";
            
            if (isAnswered) {
              if (option === currentQuestion.answer) {
                btnClass += "bg-green-50 border-green-500 text-green-700";
              } else if (option === selectedOption) {
                btnClass += "bg-red-50 border-red-500 text-red-700";
              } else {
                btnClass += "border-gray-100 text-gray-400 opacity-50";
              }
            } else {
              btnClass += "border-gray-100 hover:border-indigo-400 hover:bg-indigo-50 text-gray-700";
            }

            return (
              <button
                key={idx}
                onClick={() => handleOptionClick(option)}
                disabled={isAnswered}
                className={btnClass}
              >
                <span>{option}</span>
                {isAnswered && option === currentQuestion.answer && (
                    <i className="fa-solid fa-check-circle text-green-500"></i>
                )}
                 {isAnswered && option === selectedOption && option !== currentQuestion.answer && (
                    <i className="fa-solid fa-times-circle text-red-500"></i>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Next Button */}
      {isAnswered && (
        <div className="flex justify-end animate-in fade-in slide-in-from-bottom-4">
          <button
            onClick={handleNext}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-indigo-200 transition flex items-center gap-2"
          >
            {currentIndex === questions.length - 1 ? "Finish" : "Next Question"}
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;