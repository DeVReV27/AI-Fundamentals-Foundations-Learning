
import React, { useState } from 'react';
import { QuizQuestion } from '../types';

interface QuizProps {
  questions: QuizQuestion[];
  onPass: () => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, onPass }) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelect = (qId: string, index: number) => {
    if (isSubmitted) return;
    setAnswers(prev => ({ ...prev, [qId]: index }));
  };

  const handleSubmit = () => {
    let currentScore = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        currentScore++;
      }
    });
    setScore(currentScore);
    setIsSubmitted(true);

    if (currentScore === questions.length) {
      setTimeout(() => onPass(), 1500);
    }
  };

  const isComplete = Object.keys(answers).length === questions.length;
  const passed = score === questions.length;

  return (
    <div className="bg-[#efeae3] rounded-[3rem] p-10 md:p-14 shadow-inner border border-slate-200 mt-16 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-40 h-40 bg-white/40 blur-3xl rounded-full -mr-20 -mt-20"></div>
      
      <div className="relative z-10">
        <div className="flex items-center space-x-4 mb-10">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-800 shadow-sm border border-white">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h3 className="text-2xl font-black text-slate-900 uppercase tracking-widest">KNOWLEDGE CHALLENGE</h3>
        </div>

        <div className="space-y-12">
          {questions.map((q, qIdx) => (
            <div key={q.id} className="space-y-6">
              <p className="font-black text-slate-900 text-xl leading-snug">0{qIdx + 1}. {q.question.toUpperCase()}</p>
              <div className="grid gap-4">
                {q.options.map((opt, oIdx) => {
                  const isSelected = answers[q.id] === oIdx;
                  const isCorrect = q.correctAnswer === oIdx;
                  let cardClass = "p-6 rounded-[2rem] border-2 transition-all text-left font-bold text-lg ";
                  
                  if (isSubmitted) {
                    if (isCorrect) cardClass += "bg-emerald-800 border-emerald-800 text-white shadow-lg shadow-emerald-800/20";
                    else if (isSelected && !isCorrect) cardClass += "bg-red-500 border-red-500 text-white shadow-lg shadow-red-500/20";
                    else cardClass += "bg-white border-slate-100 opacity-30";
                  } else {
                    cardClass += isSelected 
                      ? "bg-white border-emerald-900 shadow-xl shadow-emerald-900/10 text-emerald-900 scale-[1.02]" 
                      : "bg-white/50 border-white hover:border-slate-300 text-slate-500 hover:scale-[1.01]";
                  }

                  return (
                    <button
                      key={oIdx}
                      onClick={() => handleSelect(q.id, oIdx)}
                      disabled={isSubmitted}
                      className={cardClass}
                    >
                      <span className="font-black mr-4 text-emerald-900/40">{String.fromCharCode(65 + oIdx)}</span>
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t-2 border-white/50 flex flex-col items-center">
          {isSubmitted ? (
            <div className="text-center animate-in zoom-in duration-500">
              {passed ? (
                <div className="space-y-6">
                  <div className="text-7xl">🏆</div>
                  <div>
                    <h4 className="text-3xl font-black text-emerald-900 uppercase tracking-widest">PERFECT SCORE</h4>
                    <p className="text-slate-600 font-bold text-lg mt-2">Unlocking next module portal...</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="text-7xl">🧪</div>
                  <div>
                    <h4 className="text-3xl font-black text-red-700 uppercase tracking-widest">NOT QUALIFIED</h4>
                    <p className="text-slate-600 font-bold text-lg mt-2">You achieved {score}/{questions.length} accuracy. Please review and re-attempt.</p>
                  </div>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-12 py-5 bg-slate-900 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-xl"
                  >
                    RE-ATTEMPT MODULE
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!isComplete}
              className="w-full sm:w-auto px-16 py-6 text-white rounded-[2.5rem] font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-emerald-900/20 transition-all disabled:opacity-50 hover:scale-105 active:scale-95"
              style={{ backgroundColor: '#104914' }}
            >
              SUBMIT CHALLENGE
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
