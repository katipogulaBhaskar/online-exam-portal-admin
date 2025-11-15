import React, { useState } from 'react';
import axios from 'axios';
import './Questions.css';
import { FiSearch } from 'react-icons/fi';

const Questions = () => {
  const [examId, setExamId] = useState('');
  const [searchExamId, setSearchExamId] = useState('');
  const [questionText, setQuestionText] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const fetchQuestions = async () => {
    if (!searchExamId) return;
    try {
      const res = await axios.get(`http://localhost:5000/api/question/get/${searchExamId}`);
      setQuestions(res.data);
    } catch (err) {
      console.error('Error fetching questions', err);
    }
  };

  const handleAddOrUpdate = async () => {
    if (!examId || !questionText || options.some(opt => !opt)) return;

    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/question/update/${editingId}`, {
          questionText,
          options,
          correctAnswer,
        });
      } else {
        await axios.post(`http://localhost:5000/api/question/add`, {
          examId,
          questionText,
          options,
          correctAnswer,
        });
      }

      setQuestionText('');
      setOptions(['', '', '', '']);
      setCorrectAnswer(0);
      setEditingId(null);
      fetchQuestions();
    } catch (err) {
      console.error('Error adding/updating question', err);
    }
  };

  const handleEdit = (q) => {
    setEditingId(q._id);
    setExamId(searchExamId);
    setQuestionText(q.questionText);
    setOptions([...q.options]);
    setCorrectAnswer(q.correctAnswer);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/question/delete/${id}`);
      fetchQuestions();
    } catch (err) {
      console.error('Error deleting question', err);
    }
  };

  return (
    <div className="questions-container">
      <div className="exam-search-bar">
        <input
          type="text"
          placeholder="Search Exam ID"
          value={searchExamId}
          onChange={(e) => setSearchExamId(e.target.value)}
        />
        <button onClick={fetchQuestions}>
          <FiSearch size={18} />
        </button>
      </div>

      <div className="question-form">
        <h3>{editingId ? 'Edit' : 'Add'} Question</h3>
        <div className="form-grid">
          <input
            type="text"
            placeholder="Exam ID"
            value={examId}
            onChange={(e) => setExamId(e.target.value)}
          />
          <textarea
            placeholder="Question Text"
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
          />
          <div className="options-grid">
            {options.map((opt, idx) => (
              <input
                key={idx}
                type="text"
                placeholder={`Option ${idx + 1}`}
                value={opt}
                onChange={(e) => {
                  const updated = [...options];
                  updated[idx] = e.target.value;
                  setOptions(updated);
                }}
              />
            ))}
          </div>
          <select
            value={correctAnswer}
            onChange={(e) => setCorrectAnswer(Number(e.target.value))}
          >
            {options.map((_, idx) => (
              <option key={idx} value={idx}>
                Correct Answer: Option {idx + 1}
              </option>
            ))}
          </select>
          <button onClick={handleAddOrUpdate}>
            {editingId ? 'Update' : 'Add'} Question
          </button>
        </div>
      </div>

      <div className="questions-list">
        {questions.map((q, index) => (
          <div className="question-card" key={q._id}>
            <h3>Q{index + 1}: {q.questionText}</h3>
            <ul>
              {q.options.map((opt, idx) => (
                <li key={idx}>
                  {idx === q.correctAnswer ? <strong>{opt} ✅</strong> : opt}
                </li>
              ))}
            </ul>
            <div className="card-actions">
              <button onClick={() => handleEdit(q)}>Edit</button>
              <button onClick={() => handleDelete(q._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Questions;
