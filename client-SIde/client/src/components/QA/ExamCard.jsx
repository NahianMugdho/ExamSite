import React from 'react';

const ExamCard = ({ question, index, revealed, onReveal, score, onMark }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">

      <div className="flex items-start gap-3">
        <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-400 font-bold text-sm flex items-center justify-center">
          {index + 1}
        </span>
        <div className="flex-1 pt-0.5">
          {question.topic && (
            <span className="inline-block text-xs font-semibold text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full mb-2">
              {question.topic}
            </span>
          )}
          <p className="text-slate-100 text-lg font-medium leading-relaxed">{question.question}</p>
        </div>
      </div>

      {!revealed ? (
        <button
          onClick={onReveal}
          className="w-full py-3 border-2 border-dashed border-slate-700 hover:border-indigo-500 rounded-xl text-slate-500 hover:text-indigo-400 text-sm font-semibold transition-all duration-200"
        >
          👁 Reveal Answer
        </button>
      ) : (
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Answer</p>
          <p className="text-emerald-300 text-base font-medium leading-relaxed">{question.answer}</p>
        </div>
      )}

      {revealed && (
        <div>
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-3">Did you get it right?</p>
          <div className="flex gap-3">
            <button
              onClick={() => onMark('correct')}
              className={`flex-1 py-2.5 rounded-xl font-semibold text-sm border transition-all ${
                score === 'correct'
                  ? 'bg-emerald-500 border-emerald-400 text-white'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-emerald-500/50 hover:text-emerald-400'
              }`}
            >
              ✓ Correct
            </button>
            <button
              onClick={() => onMark('wrong')}
              className={`flex-1 py-2.5 rounded-xl font-semibold text-sm border transition-all ${
                score === 'wrong'
                  ? 'bg-red-500 border-red-400 text-white'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-red-500/50 hover:text-red-400'
              }`}
            >
              ✗ Wrong
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamCard;