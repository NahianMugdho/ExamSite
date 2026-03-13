import React from 'react';

const topicColors = [
  'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'bg-pink-500/10 text-pink-400 border-pink-500/20',
  'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  'bg-violet-500/10 text-violet-400 border-violet-500/20',
];

const getTopicColor = (topic) => {
  let hash = 0;
  for (let i = 0; i < topic.length; i++) hash = topic.charCodeAt(i) + ((hash << 5) - hash);
  return topicColors[Math.abs(hash) % topicColors.length];
};

const QuestionCard = ({ question, index, onDelete, onEdit, deleting }) => {
  const topicColor = getTopicColor(question.topic || 'General');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 group">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">

          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="text-indigo-400 font-bold text-xs">Q{index + 1}</span>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${topicColor}`}>
              {question.topic || 'General'}
            </span>
          </div>

          <p className="text-slate-200 text-sm font-medium leading-relaxed">{question.question}</p>

          <div className="mt-2 pt-2 border-t border-slate-800">
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Answer: </span>
            <span className="text-emerald-400 text-sm">{question.answer}</span>
          </div>

        </div>

        {/* Action buttons */}
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all duration-150 flex-shrink-0">
          <button
            onClick={() => onEdit(question)}
            className="p-1.5 rounded-lg hover:bg-amber-500/20 text-slate-600 hover:text-amber-400 transition-all"
            title="Edit"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>

          <button
            onClick={() => onDelete(question._id)}
            disabled={deleting === question._id}
            className="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-600 hover:text-red-400 transition-all"
            title="Delete"
          >
            {deleting === question._id ? (
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};

export default QuestionCard;