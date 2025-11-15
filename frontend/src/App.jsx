import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import DashboardLayout from './pages/Dashboard/DashboardLayout.jsx'; // Constant sidebar + navbar
import DashboardHome from './pages/Dashboard/Dashboard.jsx'; // Default dashboard screen
import Exams from './pages/Exams/Exams.jsx';
import Questions from './pages/Questions/Questions.jsx';
// import Submissions from './pages/Submissions/Submissions.jsx';
// import Results from './pages/Results/Results.jsx';

// 🔒 Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const adminId = localStorage.getItem('adminId');
  return adminId ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Dashboard Layout with nested routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="exams" element={<Exams />} />
          <Route path="questions" element={<Questions />} />
          {/* <Route path="submissions" element={<Submissions />} /> */}
          {/* <Route path="results" element={<Results />} /> */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
