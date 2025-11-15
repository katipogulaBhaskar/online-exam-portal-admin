import Exam from '../models/exam.models.js';
import Question from '../models/questions.models.js';

// ✅ Create new exam
export const createExam = async (req, res) => {
  try {
    const { title, description, duration, adminId } = req.body;

    if (!adminId) {
      return res.status(400).json({ error: 'adminId is required' });
    }

    const newExam = new Exam({
      title,
      description,
      duration,
      createdBy: adminId,
    });

    const savedExam = await newExam.save();
    res.status(201).json(savedExam);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create exam', details: err.message });
  }
};

// 📄 Get all exams
export const getAllExams = async (req, res) => {
  try {
    const exams = await Exam.find().populate('createdBy', 'username email');
    res.status(200).json(exams);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch exams' });
  }
};

// 🔍 Get single exam by ID (with questions)
export const getExamById = async (req, res) => {
  try {
    const { id } = req.params;

    const exam = await Exam.findById(id)
      .populate({
        path: 'questions',
        select: '-__v', // exclude __v
      })
      .populate('createdBy', 'username');

    if (!exam) {
      return res.status(404).json({ error: 'Exam not found' });
    }

    res.status(200).json(exam);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch exam' });
  }
};

// ✏️ Update exam
export const updateExam = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, duration } = req.body;

    const updated = await Exam.findByIdAndUpdate(
      id,
      { title, description, duration },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: 'Exam not found' });
    }

    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update exam' });
  }
};

// ❌ Delete exam
export const deleteExam = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Exam.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Exam not found' });
    }

    // Optionally delete related questions
    await Question.deleteMany({ examId: id });

    res.status(200).json({ message: 'Exam and related questions deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete exam' });
  }
};
