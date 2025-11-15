// pages/Exams.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Exams.css';

const Exams = () => {
  const [exams, setExams] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', duration: '' });
  const [editId, setEditId] = useState(null);
  const adminId = localStorage.getItem('adminId');

  const fetchExams = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/exam/get');
      setExams(res.data);
    } catch (err) {
      alert('Failed to fetch exams');
    }
  };

  useEffect(() => {
    fetchExams();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.duration) return alert('Title & duration required');

    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/exam/update/${editId}`, form);
        setEditId(null);
      } else {
        await axios.post('http://localhost:5000/api/exam/create', { ...form, adminId });
      }
      setForm({ title: '', description: '', duration: '' });
      fetchExams();
    } catch (err) {
      alert('Failed to save exam');
    }
  };

  const handleEdit = (exam) => {
    setEditId(exam._id);
    setForm({ title: exam.title, description: exam.description, duration: exam.duration });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/exam/delete/${id}`);
      fetchExams();
    } catch (err) {
      alert('Delete failed');
    }
  };

  return (
    <div className="exam-wrapper">
      {/* Form Card */}
      <div className="exam-form-card">
        <h2>{editId ? 'Edit Exam' : 'Create Exam'}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input
            type="number"
            placeholder="Duration (mins)"
            value={form.duration}
            onChange={(e) => setForm({ ...form, duration: e.target.value })}
          />
          <button type="submit">{editId ? 'Update Exam' : 'Add Exam'}</button>
        </form>
      </div>

      {/* Exam Cards */}
      <div className="exam-grid">
        {exams.map((exam) => (
          <div className="exam-card" key={exam._id}>
            <h3>{exam.title}</h3>
            <p>{exam.description}</p>
            <p><strong>Duration:</strong> {exam.duration} mins</p>
            <div className="exam-actions">
              <button onClick={() => handleEdit(exam)} className="edit-btn">Edit</button>
              <button onClick={() => handleDelete(exam._id)} className="delete-btn">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Exams;
