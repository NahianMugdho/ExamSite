import React, { useState, useEffect } from 'react';
import { addQuestion, updateQuestion } from '../../api.js';

const AddQuestionForm = ({ onAdded, editData, onCancelEdit, existingTopics }) => {
  const [question, setQuestion]       = useState('');
  const [answer, setAnswer]           = useState('');
  const [topic, setTopic]             = useState('General');
  const [customTopic, setCustomTopic] = useState('');
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState('');
  const [success, setSuccess]         = useState('');

  const isEditing = !!editData;

  useEffect(() => {
    if (editData) {
      setQuestion(editData.question);
      setAnswer(editData.answer);
      setTopic(editData.topic || 'General');
      setCustomTopic('');
    } else {
      setQuestion('');
      setAnswer('');
      setTopic('General');
      setCustomTopic('');
    }
  }, [editData]);

  // If user picks "+ Create new topic", use what they typed, otherwise use the dropdown value
  const resolvedTopic = topic === '__new__'
    ? (customTopic.trim() || 'General')
    : (topic.trim() || 'General');

  const handleSubmit = async () => {
    if (!question.trim()) {
      setError('Question is required.');
      return;
    }
    if (!answer.trim()) {
      setError('Answer is required.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      if (isEditing) {
        await updateQuestion(editData._id, question.trim(), answer.trim(), resolvedTopic);
        setSuccess('Question updated!');
      } else {
        await addQuestion(question.trim(), answer.trim(), resolvedTopic);
        setSuccess('Question added!');
        setQuestion('');
        setAnswer('');
        setTopic('General');
        setCustomTopic('');
      }
      setTimeout(() => setSuccess(''), 2000);
      onAdded();
      if (isEditing) onCancelEdit();
    } catch (err) {
      console.error('Save error:', err);
      setError('Failed to save. Check that your server is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`rounded-2xl border p-6 space-y-4 ${isEditing ? 'bg-amber-500/5 border-amber-500/30' : 'bg-slate-900 border-slate-800'}`}>

      <h2 className="text-slate-100 font-bold text-lg flex items-center gap-2">
        <span className={`w-7 h-7 rounded-md flex items-center justify-center text-sm font-bold ${isEditing ? 'bg-amber-500/20 text-amber-400' : 'bg-indigo-600/20 text-indigo-400'}`}>
          {isEditing ? 'E' : '+'}
        </span>
        {isEditing ? 'Edit Question' : 'Add New Question'}
      </h2>

      {/* Error */}
      {error && (
        <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2">
          ❌ {error}
        </p>
      )}

      {/* Success */}
      {success && (
        <p className="text-emerald-400 text-sm bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-4 py-2">
          ✅ {success}
        </p>
      )}

      {/* Topic */}
      <div>
        <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
          Topic <span className="text-slate-600 normal-case font-normal">(optional — defaults to General)</span>
        </label>
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm"
        >
          <option value="General">General</option>
          {existingTopics.filter((t) => t !== 'General').map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
          <option value="__new__">+ Create new topic</option>
        </select>

        {topic === '__new__' && (
          <input
            type="text"
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            placeholder="e.g. Networking, Data Structures, OS..."
            className="mt-2 w-full bg-slate-800 border border-indigo-500/50 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
          />
        )}
      </div>

      {/* Question */}
      <div>
        <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Question</label>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          rows={3}
          placeholder="Type your question here..."
          className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none text-sm"
        />
      </div>

      {/* Answer */}
      <div>
        <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Answer</label>
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          rows={3}
          placeholder="Type the answer here..."
          className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none text-sm"
        />
      </div>

      <div className="flex gap-3">
        {isEditing && (
          <button
            onClick={onCancelEdit}
            className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-400 font-semibold rounded-xl transition-all text-sm"
          >
            Cancel
          </button>
        )}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`flex-1 py-3 font-semibold rounded-xl transition-all text-sm text-white ${
            isEditing
              ? 'bg-amber-500 hover:bg-amber-400 disabled:bg-slate-700 disabled:text-slate-500'
              : 'bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:text-slate-500'
          }`}
        >
          {loading ? 'Saving...' : isEditing ? 'Save Changes' : '+ Add Question'}
        </button>
      </div>

    </div>
  );
};

export default AddQuestionForm;