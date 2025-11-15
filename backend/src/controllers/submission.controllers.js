import Submission from '../models/submission.models.js';
import Question from '../models/questions.models.js';
import Exam from '../models/exam.models.js';

// 📥 Submit exam answers
export const submitExam = async (req, res) => {
  try {
    const { studentId, examId, answers } = req.body;
    // answers: [{ questionId, optionShuffle, selectedAnswer }]

    if (!studentId || !examId || !Array.isArray(answers)) {
      return res.status(400).json({ error: 'Invalid submission data' });
    }

    let score = 0;

    // Calculate score by comparing shuffled answer index with original answer
    for (const ans of answers) {
      const question = await Question.findById(ans.questionId);
      if (!question) continue;

      const correctIndex = question.correctAnswer;
      const actualAnswerAfterShuffle = ans.optionShuffle[ans.selectedAnswer]; // maps selected index back to original

      if (actualAnswerAfterShuffle === correctIndex) {
        score += 1;
      }
    }

    const submission = new Submission({
      studentId,
      examId,
      questionOrder: answers,
      score,
    });

    const saved = await submission.save();
    res.status(201).json({ message: 'Exam submitted', score, submissionId: saved._id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit exam', details: err.message });
  }
};

// 📊 Get all submissions (admin)
export const getAllSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find()
      .populate('studentId', 'name email')
      .populate('examId', 'title');

    res.status(200).json(submissions);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch submissions' });
  }
};

// 👤 Get submissions by student
export const getSubmissionsByStudent = async (req, res) => {
  try {
    const { studentId } = req.params;
    const submissions = await Submission.find({ studentId })
      .populate('examId', 'title')
      .sort({ submittedAt: -1 });

    res.status(200).json(submissions);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch student submissions' });
  }
};

// 🔍 Get one submission detail
export const getSubmissionById = async (req, res) => {
  try {
    const { id } = req.params;
    const submission = await Submission.findById(id)
      .populate('studentId', 'name email')
      .populate('examId', 'title')
      .populate('questionOrder.questionId');

    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }

    res.status(200).json(submission);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch submission' });
  }
};
