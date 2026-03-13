import React, { useState, useEffect, useCallback } from 'react';
import AddQuestionForm from './AddQuestionForm.jsx';
import QuestionCard from './Questioncard.jsx';
import { getAllQuestions, deleteQuestion, getTopics } from '../../api.js';

const AddPanel = ({ onQuestionsChange }) => {
  const [questions, setQuestions]     = useState([]);
  const [topics, setTopics]           = useState([]);
  const [filterTopic, setFilterTopic] = useState('All');
  const [deleting, setDeleting]       = useState(null);
  const [editData, setEditData]       = useState(null);

  const fetchTopics = useCallback(async () => {
    try {
      const { data } = await getTopics();
      setTopics(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to fetch topics:', err);
    }
  }, []);

  const fetchQuestions = useCallback(async () => {
    try {
      const { data } = await getAllQuestions(filterTopic);
      const list = Array.isArray(data) ? data : [];
      setQuestions(list);
      onQuestionsChange(list);
    } catch (err) {
      console.error('Failed to fetch questions:', err);
      setQuestions([]);
      onQuestionsChange([]);
    }
  }, [filterTopic, onQuestionsChange]);

  useEffect(() => { fetchTopics(); }, [fetchTopics]);
  useEffect(() => { fetchQuestions(); }, [fetchQuestions]);

  const handleDelete = async (id) => {
    setDeleting(id);
    try {
      await deleteQuestion(id);
      fetchQuestions();
      fetchTopics();
    } catch (err) {
      console.error('Failed to delete:', err);
    } finally {
      setDeleting(null);
    }
  };

  const handleAdded = () => {
    fetchQuestions();
    fetchTopics();
  };

  // Group questions by topic for display
  const grouped = questions.reduce((acc, q) => {
    const t = q.topic || 'General';
    if (!acc[t]) acc[t] = [];
    acc[t].push(q);
    return acc;
  }, {});

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">

      <AddQuestionForm
        onAdded={handleAdded}
        editData={editData}
        onCancelEdit={() => setEditData(null)}
        existingTopics={topics}
      />

      {/* Filter bar */}
      {topics.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {['All', ...topics].map((t) => (
            <button
              key={t}
              onClick={() => setFilterTopic(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                filterTopic === t
                  ? 'bg-indigo-600 border-indigo-500 text-white'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      )}

      {/* Question list grouped by topic */}
      <div className="space-y-6">
        <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider px-1">
          {filterTopic === 'All' ? `All Questions (${questions.length})` : `${filterTopic} (${questions.length})`}
        </h3>

        {questions.length === 0 && (
          <div className="text-center py-14 text-slate-600 text-sm">
            <p className="text-3xl mb-3">📭</p>
            No questions yet — add your first one above!
          </div>
        )}

        {filterTopic === 'All'
          ? Object.entries(grouped).map(([topicName, qs]) => (
              <div key={topicName} className="space-y-2">
                <h4 className="text-slate-500 text-xs font-bold uppercase tracking-widest px-1 flex items-center gap-2">
                  <span className="h-px flex-1 bg-slate-800" />
                  {topicName} ({qs.length})
                  <span className="h-px flex-1 bg-slate-800" />
                </h4>
                {qs.map((q, i) => (
                  <QuestionCard
                    key={q._id}
                    question={q}
                    index={i}
                    onDelete={handleDelete}
                    onEdit={(q) => { setEditData(q); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    deleting={deleting}
                  />
                ))}
              </div>
            ))
          : questions.map((q, i) => (
              <QuestionCard
                key={q._id}
                question={q}
                index={i}
                onDelete={handleDelete}
                onEdit={(q) => { setEditData(q); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                deleting={deleting}
              />
            ))
        }
      </div>

    </div>
  );
};

export default AddPanel;