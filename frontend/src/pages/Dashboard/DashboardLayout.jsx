// pages/Dashboard/DashboardLayout.jsx
import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import ChangePasswordModal from './ChangePasswordModal.jsx';
import './Dashboard.css';

const DashboardLayout = () => {
  const navigate = useNavigate();
  const [showChangeModal, setShowChangeModal] = useState(false);

  const logout = () => {
    localStorage.removeItem('adminId');
    navigate('/login');
  };

  const handleChangePassword = () => {
    setShowChangeModal(true);
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <h2 className="sidebar-title">Admin Panel</h2>
        <nav className="nav-list">
          <button onClick={() => navigate('/dashboard')} className="nav-button">📊 Dashboard</button>
          <button onClick={() => navigate('/dashboard/exams')} className="nav-button">📝 Exams</button>
          <button onClick={() => navigate('/dashboard/questions')} className="nav-button">❓ Questions</button>
          <button onClick={() => navigate('/dashboard/submissions')} className="nav-button">📩 Submissions</button>
          <button onClick={() => navigate('/dashboard/results')} className="nav-button">📈 Results</button>
        </nav>
      </aside>

      {/* Main Area */}
      <main className="dashboard-main">
        {/* Top Navbar */}
        <header className="top-navbar">
          <div />
          <div>
            <button onClick={handleChangePassword} className="nav-btn">Change Password</button>
            <button onClick={logout} className="nav-btn logout-btn">Logout</button>
          </div>
        </header>

        {/* Subpage Outlet */}
        <div className="dashboard-content">
          <Outlet />
        </div>
      </main>

      {/* Change Password Modal */}
      {showChangeModal && (
        <ChangePasswordModal onClose={() => setShowChangeModal(false)} />
      )}
    </div>
  );
};

export default DashboardLayout;
