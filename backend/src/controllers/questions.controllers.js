import Question from '../models/questions.models.js';
import Exam from '../models/exam.models.js';

// ➕ Add a new question to an exam
export const addQuestion = async (req, res) => {
  try {
    const { examId, questionText, options, correctAnswer } = req.body;

    const newQuestion = new Question({
      examId,
      questionText,
      options,
      correctAnswer,
    });

    const savedQuestion = await newQuestion.save();

    // Push question to exam's questions array
    await Exam.findByIdAndUpdate(examId, {
      $push: { questions: savedQuestion._id },
    });

    res.status(201).json(savedQuestion);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add question', details: err.message });
  }
};

// 📋 Get all questions for an exam
export const getQuestionsByExam = async (req, res) => {
  try {
    const { examId } = req.params;

    const questions = await Question.find({ examId });
    res.status(200).json(questions);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
};

// ✏️ Update a question
export const updateQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const { questionText, options, correctAnswer } = req.body;

    const updated = await Question.findByIdAndUpdate(
      id,
      { questionText, options, correctAnswer },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: 'Question not found' });
    }

    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update question' });
  }
};

// ❌ Delete a question
export const deleteQuestion = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Question.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Question not found' });
    }

    // Remove from exam's questions array
    await Exam.findByIdAndUpdate(deleted.examId, {
      $pull: { questions: id },
    });

    res.status(200).json({ message: 'Question deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete question' });
  }
};
