const express = require('express');
const cors = require('cors');
const { MongoClient, ObjectId } = require('mongodb');
require('dotenv').config();

const app = express();

// ── Middleware ───────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── MongoDB Native Connection ────────────────────────────
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017';
const DB_NAME   = process.env.DB_NAME   || 'qa_exam';

const client = new MongoClient(MONGO_URI);
let db;

async function connectDB() {
  await client.connect();
  db = client.db(DB_NAME);
  console.log(`✅ MongoDB connected — database: "${DB_NAME}"`);
}

const col = () => db.collection('questions');

// ── Routes ───────────────────────────────────────────────

// GET all questions — sorted by topic then createdAt
app.get('/api/questions', async (req, res) => {
  try {
    const { topic } = req.query;
    const filter = topic && topic !== 'All' ? { topic } : {};
    const docs = await col().find(filter).sort({ topic: 1, createdAt: -1 }).toArray();
    res.json(docs);
  } catch (err) {
    console.error('GET /api/questions:', err);
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
});

// GET all unique topics
app.get('/api/topics', async (req, res) => {
  try {
    const topics = await col().distinct('topic');
    res.json(topics.filter(Boolean).sort());
  } catch (err) {
    console.error('GET /api/topics:', err);
    res.status(500).json({ error: 'Failed to fetch topics' });
  }
});

// POST — add a new question
app.post('/api/questions', async (req, res) => {
  try {
    const { question, answer, topic } = req.body;

    if (!question || !answer) {
      return res.status(400).json({ error: 'Question and answer are required' });
    }

    const doc = {
      question: question.trim(),
      answer:   answer.trim(),
      topic:    (topic || 'General').trim(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await col().insertOne(doc);
    res.status(201).json({ _id: result.insertedId, ...doc });
  } catch (err) {
    console.error('POST /api/questions:', err);
    res.status(500).json({ error: 'Failed to save question' });
  }
});

// PUT — edit a question
app.put('/api/questions/:id', async (req, res) => {
  try {
    const { question, answer, topic } = req.body;

    if (!question || !answer) {
      return res.status(400).json({ error: 'Question and answer are required' });
    }

    const update = {
      $set: {
        question: question.trim(),
        answer:   answer.trim(),
        topic:    (topic || 'General').trim(),
        updatedAt: new Date(),
      },
    };

    const result = await col().findOneAndUpdate(
      { _id: new ObjectId(req.params.id) },
      update,
      { returnDocument: 'after' }
    );

    if (!result) {
      return res.status(404).json({ error: 'Question not found' });
    }

    res.json(result);
  } catch (err) {
    console.error('PUT /api/questions/:id:', err);
    res.status(500).json({ error: 'Failed to update question' });
  }
});

// DELETE — remove a question by id
app.delete('/api/questions/:id', async (req, res) => {
  try {
    const result = await col().deleteOne({ _id: new ObjectId(req.params.id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Question not found' });
    }

    res.json({ message: 'Deleted successfully', id: req.params.id });
  } catch (err) {
    console.error('DELETE /api/questions/:id:', err);
    res.status(500).json({ error: 'Failed to delete question' });
  }
});

// GET health check
app.get('/api/health', async (req, res) => {
  try {
    await db.command({ ping: 1 });
    res.json({ status: 'ok', mongo: 'connected', database: DB_NAME });
  } catch {
    res.status(500).json({ status: 'error', mongo: 'disconnected' });
  }
});

// ── Start ────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('❌ Failed to connect to MongoDB:', err);
    process.exit(1);
  });