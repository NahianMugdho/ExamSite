import React, { useState } from 'react';

const ExamResults = ({ questions, scores, onRetry }) => {
  const [reviewTopic, setReviewTopic] = useState('All');

  const correct  = scores.filter((s) => s === 'correct').length;
  const wrong    = scores.filter((s) => s === 'wrong').length;
  const skipped  = scores.filter((s) => s === null).length;
  const pct      = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;

  const grade =
    pct >= 80 ? { emoji: '🏆', label: 'Excellent!',      color: 'text-emerald-400', border: 'border-emerald-500/30' } :
    pct >= 60 ? { emoji: '📚', label: 'Good effort!',    color: 'text-amber-400',   border: 'border-amber-500/30'   } :
                { emoji: '💪', label: 'Keep practicing!', color: 'text-red-400',     border: 'border-red-500/30'     };

  // Topic-wise breakdown
  const topicStats = questions.reduce((acc, q, i) => {
    const t = q.topic || 'General';
    if (!acc[t]) acc[t] = { correct: 0, wrong: 0, skipped: 0, total: 0 };
    acc[t].total++;
    if (scores[i] === 'correct') acc[t].correct++;
    else if (scores[i] === 'wrong') acc[t].wrong++;
    else acc[t].skipped++;
    return acc;
  }, {});

  const allTopics = ['All', ...Object.keys(topicStats).sort()];

  const reviewQuestions = reviewTopic === 'All'
    ? questions
    : questions.filter((q) => (q.topic || 'General') === reviewTopic);

  const reviewScores = reviewTopic === 'All'
    ? scores
    : questions.reduce((acc, q, i) => {
        if ((q.topic || 'General') === reviewTopic) acc.push(scores[i]);
        return acc;
      }, []);

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl space-y-5">

      {/* Score banner */}
      <div className={`bg-slate-900 border ${grade.border} rounded-2xl p-8 text-center space-y-3`}>
        <div className="text-5xl">{grade.emoji}</div>
        <h2 className="text-white font-bold text-2xl">{grade.label}</h2>
        <div className={`text-7xl font-black ${grade.color}`}>{pct}%</div>
        <p className="text-slate-500 text-sm">{correct} of {questions.length} correct</p>
      </div>

      {/* Overall breakdown */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-center">
          <div className="text-emerald-400 font-black text-2xl">{correct}</div>
          <div className="text-emerald-400/60 text-xs font-semibold uppercase tracking-wider mt-1">Correct</div>
        </div>
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-center">
          <div className="text-red-400 font-black text-2xl">{wrong}</div>
          <div className="text-red-400/60 text-xs font-semibold uppercase tracking-wider mt-1">Wrong</div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 text-center">
          <div className="text-slate-400 font-black text-2xl">{skipped}</div>
          <div className="text-slate-500 text-xs font-semibold uppercase tracking-wider mt-1">Skipped</div>
        </div>
      </div>

      {/* Per-topic breakdown */}
      {Object.keys(topicStats).length > 1 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
          <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Performance by Topic</h3>
          {Object.entries(topicStats).sort(([a],[b]) => a.localeCompare(b)).map(([t, s]) => {
            const tPct = Math.round((s.correct / s.total) * 100);
            return (
              <div key={t}>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span className="font-semibold">{t}</span>
                  <span>{s.correct}/{s.total} — {tPct}%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${tPct >= 70 ? 'bg-emerald-500' : tPct >= 40 ? 'bg-amber-500' : 'bg-red-500'}`}
                    style={{ width: `${tPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Answer review with topic filter */}
      <div className="space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Answer Review</h3>
          <div className="flex gap-2 flex-wrap">
            {allTopics.map((t) => (
              <button key={t} onClick={() => setReviewTopic(t)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                  reviewTopic === t
                    ? 'bg-indigo-600 border-indigo-500 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'
                }`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {reviewQuestions.map((q, i) => (
          <div key={q._id}
            className={`rounded-xl p-4 border text-sm ${
              reviewScores[i] === 'correct' ? 'bg-emerald-500/5 border-emerald-500/20'
              : reviewScores[i] === 'wrong'  ? 'bg-red-500/5 border-red-500/20'
              : 'bg-slate-800/50 border-slate-700'
            }`}
          >
            {q.topic && (
              <span className="text-xs font-semibold text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full mb-2 inline-block">
                {q.topic}
              </span>
            )}
            <p className="text-slate-300 font-medium mt-1">{q.question}</p>
            <p className="text-slate-500 mt-1"><span className="font-semibold">A:</span> {q.answer}</p>
            <span className={`text-xs font-bold mt-2 inline-block ${
              reviewScores[i] === 'correct' ? 'text-emerald-400'
              : reviewScores[i] === 'wrong' ? 'text-red-400'
              : 'text-slate-500'
            }`}>
              {reviewScores[i] === 'correct' ? '✓ Correct' : reviewScores[i] === 'wrong' ? '✗ Wrong' : '— Skipped'}
            </span>
          </div>
        ))}
      </div>

      <button onClick={onRetry}
        className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all">
        🔄 Try Again
      </button>

    </div>
  );
};

export default ExamResults;