import express from 'express';
import { signup, login, logout, changePassword } from '../controllers/admin.controllers.js';
import { createExam, getAllExams, getExamById, updateExam, deleteExam } from '../controllers/exam.controllers.js';
import { addQuestion, getQuestionsByExam, updateQuestion, deleteQuestion } from '../controllers/questions.controllers.js';
import { submitExam, getAllSubmissions, getSubmissionsByStudent, getSubmissionById } from '../controllers/submission.controllers.js';



const router = express.Router();

// Admin authentication
router.post('/signup', signup);
router.post('/login', login);
router.post('/logout', logout);
router.post('/change-password', changePassword);


// creating exams 
router.post('/exam/create', createExam);       // Create new exam
router.get('/exam/get', getAllExams);       // Get all exams
router.get('/exam/get/:id', getExamById);    // Get single exam with questions
router.put('/exam/update/:id', updateExam);     // Update exam
router.delete('exam/delete/:id', deleteExam);  // Delete exam

// Adding questions
router.post('/question/add', addQuestion);
router.get('/question/get/:examId', getQuestionsByExam);
router.put('/question/update/:id', updateQuestion);
router.delete('/question/delete/:id', deleteQuestion);

// Submitting exam...
router.post('/exam/submit', submitExam); // 📥 Submit exam
router.get('/exam/get', getAllSubmissions); // 📊 Get all submissions (admin)
router.get('/submit/student/:studentId', getSubmissionsByStudent); // 👤 By student
router.get('/submit/:id', getSubmissionById); // 🔍 Detailed submission


export default router;
