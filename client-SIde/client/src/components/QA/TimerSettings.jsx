import React from 'react';

const TimerSettings = ({ perQuestion, setPerQuestion, totalMinutes, setTotalMinutes, perQSeconds, setPerQSeconds }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">

      <h3 className="text-slate-300 font-semibold text-sm uppercase tracking-wider flex items-center gap-2">
        <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Timer Settings
      </h3>

      <div className="flex gap-3">
        <button
          onClick={() => setPerQuestion(false)}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
            !perQuestion
              ? 'bg-indigo-600 border-indigo-500 text-white'
              : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600 hover:text-slate-200'
          }`}
        >
          Total Exam Timer
        </button>
        <button
          onClick={() => setPerQuestion(true)}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
            perQuestion
              ? 'bg-indigo-600 border-indigo-500 text-white'
              : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600 hover:text-slate-200'
          }`}
        >
          Per-Question Timer
        </button>
      </div>

      {!perQuestion ? (
        <div>
          <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider block mb-2">
            Duration:{' '}
            <span className="text-indigo-400">{totalMinutes} minutes</span>
          </label>
          <input
            type="range" min={5} max={180} step={5}
            value={totalMinutes}
            onChange={(e) => setTotalMinutes(Number(e.target.value))}
            className="w-full accent-indigo-500"
          />
          <div className="flex justify-between text-slate-600 text-xs mt-1">
            <span>5 min</span>
            <span>90 min</span>
            <span>180 min</span>
          </div>
        </div>
      ) : (
        <div>
          <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider block mb-2">
            Per Question:{' '}
            <span className="text-indigo-400">{perQSeconds} seconds</span>
          </label>
          <input
            type="range" min={10} max={120} step={5}
            value={perQSeconds}
            onChange={(e) => setPerQSeconds(Number(e.target.value))}
            className="w-full accent-indigo-500"
          />
          <div className="flex justify-between text-slate-600 text-xs mt-1">
            <span>10s</span>
            <span>60s</span>
            <span>120s</span>
          </div>
        </div>
      )}

    </div>
  );
};

export default TimerSettings;