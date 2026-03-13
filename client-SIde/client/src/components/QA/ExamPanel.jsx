import React, { useState, useEffect, useRef } from 'react';
import TimerSettings from './TimerSettings.jsx';
import ExamCard from './ExamCard.jsx';
import ExamResults from './ExamResults.jsx';

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

const fmtTime = (secs) => {
  const m = Math.floor(secs / 60).toString().padStart(2, '0');
  const s = (secs % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};

const ExamPanel = ({ questions }) => {
  const [phase, setPhase]                 = useState('setup');
  const [examQuestions, setExamQuestions] = useState([]);
  const [current, setCurrent]             = useState(0);
  const [revealed, setRevealed]           = useState(false);
  const [scores, setScores]               = useState([]);
  const [timeLeft, setTimeLeft]           = useState(0);

  // Timer config
  const [perQuestion, setPerQuestion]     = useState(false);
  const [totalMinutes, setTotalMinutes]   = useState(30);
  const [perQSeconds, setPerQSeconds]     = useState(30);

  // Topic + order + count config
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [orderMode, setOrderMode]         = useState('random');
  const [questionCount, setQuestionCount] = useState(20);

  const timerRef = useRef(null);

  // Unique topics
  const allTopics = ['All', ...Array.from(new Set(questions.map((q) => q.topic || 'General'))).sort()];

  // Questions filtered by topic
  const filteredQuestions = selectedTopic === 'All'
    ? questions
    : questions.filter((q) => (q.topic || 'General') === selectedTopic);

  // Clamp count: min 5, max min(100, available)
  const minCount = Math.min(5, filteredQuestions.length);
  const maxCount = Math.min(100, filteredQuestions.length);

  // Keep questionCount in valid range when filteredQuestions changes
  useEffect(() => {
    if (filteredQuestions.length === 0) return;
    setQuestionCount((prev) => Math.max(minCount, Math.min(prev, maxCount)));
  }, [selectedTopic, filteredQuestions.length]);

  // Timer tick
  useEffect(() => {
    if (phase !== 'running') return;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          if (perQuestion) goNext(true);
          else setPhase('finished');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [phase, current, perQuestion]);

  const startExam = () => {
    let pool = orderMode === 'random'
      ? shuffle(filteredQuestions)
      : [...filteredQuestions].sort((a, b) => (a.topic || '').localeCompare(b.topic || ''));

    // Slice to selected count
    const selected = pool.slice(0, questionCount);

    setExamQuestions(selected);
    setScores(new Array(selected.length).fill(null));
    setCurrent(0);
    setRevealed(false);
    setTimeLeft(perQuestion ? perQSeconds : totalMinutes * 60);
    setPhase('running');
  };

  const goNext = (timedOut = false) => {
    if (!timedOut && !revealed) return;
    const nextIdx = current + 1;
    if (nextIdx >= examQuestions.length) {
      clearInterval(timerRef.current);
      setPhase('finished');
    } else {
      setCurrent(nextIdx);
      setRevealed(false);
      if (perQuestion) setTimeLeft(perQSeconds);
    }
  };

  const goPrev = () => {
    if (current === 0) return;
    setCurrent(current - 1);
    setRevealed(false);
  };

  const markScore = (val) => {
    const updated = [...scores];
    updated[current] = val;
    setScores(updated);
  };

  const timerColor = timeLeft <= 10 ? 'text-red-400' : timeLeft <= 30 ? 'text-amber-400' : 'text-emerald-400';
  const timerBg    = timeLeft <= 10 ? 'bg-red-500/10 border-red-500/30' : timeLeft <= 30 ? 'bg-amber-500/10 border-amber-500/30' : 'bg-emerald-500/10 border-emerald-500/30';

  const correct   = scores.filter((s) => s === 'correct').length;
  const wrong     = scores.filter((s) => s === 'wrong').length;
  const remaining = scores.filter((s) => s === null).length;

  // ── No questions ──────────────────────────────────────
  if (questions.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center space-y-3">
        <div className="text-5xl">📭</div>
        <p className="text-slate-400 text-lg font-medium">No questions yet!</p>
        <p className="text-slate-600 text-sm">Switch to <span className="text-indigo-400">Add Questions</span> to get started.</p>
      </div>
    );
  }

  // ── Setup ─────────────────────────────────────────────
  if (phase === 'setup') {
    return (
      <div className="container mx-auto px-4 py-6 max-w-lg space-y-5">

        {/* Header */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-2">
          <div className="text-4xl mb-3">🎯</div>
          <h2 className="text-white font-bold text-xl">Ready to Practice?</h2>
          <p className="text-slate-400 text-sm">{questions.length} total questions available</p>
        </div>

        {/* Topic selector */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-slate-300 font-semibold text-sm uppercase tracking-wider">📚 Topic</h3>
          <div className="flex gap-2 flex-wrap">
            {allTopics.map((t) => {
              const count = t === 'All' ? questions.length : questions.filter((q) => (q.topic || 'General') === t).length;
              return (
                <button
                  key={t}
                  onClick={() => setSelectedTopic(t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    selectedTopic === t
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
                  }`}
                >
                  {t} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Question count selector */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-slate-300 font-semibold text-sm uppercase tracking-wider">🔢 Number of Questions</h3>
            <span className="text-indigo-400 font-black text-2xl">{questionCount}</span>
          </div>

          {filteredQuestions.length < 5 ? (
            <p className="text-amber-400 text-xs bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">
              ⚠️ Only {filteredQuestions.length} question{filteredQuestions.length !== 1 ? 's' : ''} available for this topic. Add more to enable selection.
            </p>
          ) : (
            <>
              <input
                type="range"
                min={minCount}
                max={maxCount}
                step={1}
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full accent-indigo-500"
              />
              <div className="flex justify-between text-slate-600 text-xs">
                <span>{minCount} min</span>
                <span className="text-slate-500">{Math.round(maxCount / 2)} mid</span>
                <span>{maxCount} max</span>
              </div>

              {/* Quick pick buttons */}
              <div className="flex gap-2 flex-wrap">
                {[5, 10, 20, 30, 50, 100].filter((n) => n <= maxCount && n >= minCount).map((n) => (
                  <button
                    key={n}
                    onClick={() => setQuestionCount(n)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      questionCount === n
                        ? 'bg-indigo-600 border-indigo-500 text-white'
                        : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
                    }`}
                  >
                    {n}
                  </button>
                ))}
                {maxCount > 0 && (
                  <button
                    onClick={() => setQuestionCount(maxCount)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      questionCount === maxCount
                        ? 'bg-indigo-600 border-indigo-500 text-white'
                        : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
                    }`}
                  >
                    All ({maxCount})
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        {/* Order mode */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-slate-300 font-semibold text-sm uppercase tracking-wider">🔀 Question Order</h3>
          <div className="flex gap-3">
            <button
              onClick={() => setOrderMode('random')}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                orderMode === 'random'
                  ? 'bg-indigo-600 border-indigo-500 text-white'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'
              }`}
            >
              🔀 Random
            </button>
            <button
              onClick={() => setOrderMode('topic')}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                orderMode === 'topic'
                  ? 'bg-indigo-600 border-indigo-500 text-white'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'
              }`}
            >
              📂 By Topic
            </button>
          </div>
        </div>

        <TimerSettings
          perQuestion={perQuestion}
          setPerQuestion={setPerQuestion}
          totalMinutes={totalMinutes}
          setTotalMinutes={setTotalMinutes}
          perQSeconds={perQSeconds}
          setPerQSeconds={setPerQSeconds}
        />

        <button
          onClick={startExam}
          disabled={filteredQuestions.length < 5}
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-bold rounded-2xl text-base transition-all shadow-lg shadow-indigo-600/25"
        >
          🚀 Start Exam — {questionCount} question{questionCount !== 1 ? 's' : ''}
        </button>

      </div>
    );
  }

  // ── Finished ──────────────────────────────────────────
  if (phase === 'finished') {
    return (
      <ExamResults
        questions={examQuestions}
        scores={scores}
        onRetry={() => setPhase('setup')}
      />
    );
  }

  // ── Running ───────────────────────────────────────────
  const q = examQuestions[current];

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl space-y-4">

      {/* Progress + Timer */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex justify-between text-xs text-slate-500 mb-1.5">
            <span>Question {current + 1} of {examQuestions.length}</span>
            <span>{Math.round((current / examQuestions.length) * 100)}% done</span>
          </div>
          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all duration-500"
              style={{ width: `${(current / examQuestions.length) * 100}%` }}
            />
          </div>
        </div>
        <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border font-mono font-bold text-lg ${timerBg} ${timerColor}`}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {fmtTime(timeLeft)}
        </div>
      </div>

      <ExamCard
        question={q}
        index={current}
        revealed={revealed}
        onReveal={() => setRevealed(true)}
        score={scores[current]}
        onMark={markScore}
      />

      <div className="flex gap-3">
        <button onClick={goPrev} disabled={current === 0}
          className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 font-semibold rounded-xl text-sm transition-all">
          ← Prev
        </button>
        <button onClick={() => goNext()} disabled={!revealed}
          className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 disabled:cursor-not-allowed text-white font-semibold rounded-xl text-sm transition-all">
          {current === examQuestions.length - 1 ? '🏁 Finish' : 'Next →'}
        </button>
        <button onClick={() => { clearInterval(timerRef.current); setPhase('finished'); }}
          className="px-5 py-2.5 bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 font-semibold rounded-xl text-sm transition-all border border-slate-700 hover:border-red-500/30">
          End
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 text-xs font-semibold text-center">
        <span className="py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400">{correct} correct</span>
        <span className="py-2 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">{wrong} wrong</span>
        <span className="py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-500">{remaining} left</span>
      </div>

    </div>
  );
};

export default ExamPanel;