import mongoose from 'mongoose';

const answerSchema = new mongoose.Schema({
  question: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true },
  selectedIndex: { type: Number, required: true }
}, { _id: false });

const examAttemptSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  answers: [answerSchema],
  score: { type: Number, required: true },
  startedAt: { type: Date, default: Date.now },
  submittedAt: { type: Date, default: Date.now },
  durationSec: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('ExamAttempt', examAttemptSchema);
