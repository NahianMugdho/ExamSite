import React, { useState } from 'react';
import AddPanel from '../QA/AddPanel.jsx';
import ExamPanel from '../QA/ExamPanel.jsx';

const Home = () => {
  const [tab, setTab] = useState('add');
  const [questions, setQuestions] = useState([]);

  const handleQuestionsChange = (data) => {
    setQuestions(Array.isArray(data) ? data : []);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">

      {/* Page header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Build & Practice Your Exams
        </h1>
        <p className="text-slate-400 text-sm">
          Add your questions, then jump into Exam Mode for a randomised quiz with a timer.
        </p>
      </div>

      {/* Tab bar */}
      <div className="flex gap-3 bg-slate-900 p-2 rounded-xl border border-slate-800">

        <button
          onClick={() => setTab('add')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 ${
            tab === 'add'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25'
              : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Questions
          {questions.length > 0 && (
            <span className="ml-1 bg-white/20 text-xs px-2 py-0.5 rounded-full">
              {questions.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setTab('exam')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 ${
            tab === 'exam'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25'
              : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          Exam Mode
        </button>

      </div>

      {/* Active panel */}
      {tab === 'add' ? (
        <AddPanel onQuestionsChange={handleQuestionsChange} />
      ) : (
        <ExamPanel questions={questions} />
      )}

    </div>
  );
};

export default Home;