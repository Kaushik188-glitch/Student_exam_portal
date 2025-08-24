import express from 'express';
import Question from '../models/Question.js';
import ExamAttempt from '../models/ExamAttempt.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// Start exam: returns randomized questions (without correct answers)
router.get('/start', requireAuth, async (req, res) => {
  try {
    const count = Math.max(1, Math.min(parseInt(req.query.count) || 10, 50));
    const questions = await Question.aggregate([{ $sample: { size: count } }]);
    const sanitized = questions.map(q => ({
      _id: q._id,
      text: q.text,
      options: q.options
    }));
    res.json({ questions: sanitized, durationSec: 30 * 60 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Submit exam: calculate score on server
router.post('/submit', requireAuth, async (req, res) => {
  try {
    const { answers, durationSec } = req.body;
    if (!Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ error: 'answers array required' });
    }
    const ids = answers.map(a => a.questionId);
    const questionDocs = await Question.find({ _id: { $in: ids } });
    const qMap = new Map(questionDocs.map(q => [String(q._id), q]));
    let score = 0;
    const normalizedAnswers = answers.map(a => {
      const q = qMap.get(String(a.questionId));
      const correct = q && typeof a.selectedIndex === 'number' && a.selectedIndex === q.correctIndex;
      if (correct) score += 1;
      return { question: a.questionId, selectedIndex: a.selectedIndex };
    });
    const attempt = await ExamAttempt.create({
      user: req.user.id,
      answers: normalizedAnswers,
      score,
      durationSec: Math.max(0, parseInt(durationSec) || 0)
    });
    // Return minimal breakdown for client display
    const breakdown = answers.map(a => {
      const q = qMap.get(String(a.questionId));
      return {
        questionId: a.questionId,
        correctIndex: q ? q.correctIndex : null,
        selectedIndex: a.selectedIndex
      };
    });
    res.json({ attemptId: attempt._id, score, total: questionDocs.length, breakdown });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
