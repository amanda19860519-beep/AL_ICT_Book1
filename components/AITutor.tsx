import React, { useState, useEffect, useRef } from 'react';
import { explainConcept } from '../services/geminiService';

interface AITutorProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClose: () => void;
}

const AITutor: React.FC<AITutorProps> = ({ question, answer, isOpen, onClose }) => {
  const [explanation, setExplanation] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [hasFetched, setHasFetched] = useState<boolean>(false);

  // Reset state when the question changes or modal opens
  useEffect(() => {
    if (isOpen && !hasFetched) {
      setLoading(true);
      explainConcept(question, answer)
        .then(text => {
            setExplanation(text);
            setLoading(false);
            setHasFetched(true);
        })
        .catch(() => {
            setExplanation("Sorry, I couldn't generate an explanation right now.");
            setLoading(false);
            setHasFetched(true);
        });
    }
  }, [isOpen, hasFetched, question, answer]);

  // Reset fetched state when question changes significantly
  useEffect(() => {
    setHasFetched(false);
    setExplanation('');
  }, [question]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[80vh]">
        <div className="bg-indigo-600 p-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-robot text-xl"></i>
            <h3 className="font-bold text-lg">AI Tutor</h3>
          </div>
          <button onClick={onClose} className="hover:bg-indigo-700 p-2 rounded-full transition">
            <i className="fa-solid fa-times"></i>
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          <div className="mb-4">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Concept</h4>
            <p className="font-medium text-gray-800">{question}</p>
          </div>

          <div className="mb-6">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Answer</h4>
            <p className="font-bold text-indigo-600">{answer}</p>
          </div>

          <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
            <h4 className="text-sm font-bold text-indigo-800 mb-2 flex items-center gap-2">
              <i className="fa-solid fa-sparkles"></i> Explanation
            </h4>
            {loading ? (
              <div className="flex items-center gap-2 text-indigo-400 animate-pulse">
                <i className="fa-solid fa-circle-notch fa-spin"></i>
                <span className="text-sm">Generating insight...</span>
              </div>
            ) : (
              <div className="text-gray-700 text-sm leading-relaxed prose prose-indigo">
                 {/* Simple formatting for markdown-like bolding if Gemini sends it */}
                 {explanation.split('**').map((part, i) => 
                   i % 2 === 1 ? <strong key={i}>{part}</strong> : part
                 )}
              </div>
            )}
          </div>
        </div>
        
        <div className="p-4 border-t border-gray-100 bg-gray-50 text-center">
            <p className="text-xs text-gray-400">Powered by Gemini 2.5 Flash</p>
        </div>
      </div>
    </div>
  );
};

export default AITutor;