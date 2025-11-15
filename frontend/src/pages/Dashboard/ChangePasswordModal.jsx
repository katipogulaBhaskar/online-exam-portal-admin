// components/ChangePasswordModal.jsx
import React, { useState } from 'react';
import { FiX, FiCheckCircle } from 'react-icons/fi';
import axios from 'axios';

const ChangePasswordModal = ({ onClose }) => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    const adminId = localStorage.getItem('adminId');
    if (!adminId || !oldPassword || !newPassword || newPassword !== confirmPassword) return;

    try {
      const res = await axios.post('http://localhost:5000/api/change-password', {
        adminId,
        oldPassword,
        newPassword,
      });

      if (res.data.success) {
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          onClose();
        }, 1500);
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update password');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-black/30">
      <div className="relative bg-white rounded-2xl p-6 w-80 shadow-2xl animate-fade-in transition-all duration-300">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-2.5 right-2.5 text-gray-400 hover:text-red-500 transition-colors"
        >
          <FiX size={20} />
        </button>

        {/* Heading */}
        <h3 className="text-lg font-semibold text-center mb-4 text-gray-800">Change Password</h3>

        {/* Inputs */}
        <input
          type="password"
          placeholder="Old Password"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
          className="w-full px-3 py-2 mb-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full px-3 py-2 mb-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <input
          type="password"
          placeholder="Confirm New Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full px-3 py-2 mb-4 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        {/* Actions */}
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-md bg-gray-300 text-gray-800 hover:bg-gray-400 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-1.5 rounded-md bg-green-600 text-white hover:bg-green-700 transition-colors"
          >
            Update Password
          </button>
        </div>

        {/* Success Overlay */}
        {success && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/80 backdrop-blur-sm rounded-2xl animate-fade-in">
            <FiCheckCircle size={48} className="text-green-600 animate-ping-once" />
            <p className="text-green-700 font-semibold">Password updated!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChangePasswordModal;
