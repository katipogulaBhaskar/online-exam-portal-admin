import Admin from '../models/admin.models.js';
import bcrypt from 'bcryptjs';

// Signup
export const signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if user already exists
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 8);

    // Create new admin
    const newAdmin = new Admin({ username, email, password: hashedPassword });
    await newAdmin.save();

    res.status(201).json({ message: 'Signup successful', adminId: newAdmin._id });
  } catch (err) {
    res.status(500).json({ message: 'Error creating admin' });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Incorrect password' });
    }

    res.status(200).json({ message: 'Login successful', adminId: admin._id });
  } catch (err) {
    res.status(500).json({ message: 'Error logging in' });
  }
};

// Change password endpoint
export const changePassword = async (req, res) => {
  try {
    const { adminId, oldPassword, newPassword } = req.body;

    // Find admin by ID
    const admin = await Admin.findById(adminId);
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    // Check if old password is correct
    const isMatch = await bcrypt.compare(oldPassword, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Old password is incorrect' });
    }

    // Validate new password
    if (!newPassword || newPassword.length < 0) {
      return res.status(400).json({ message: 'Password must be at least one characters' });
    }

    // Hash and update new password
    const hashedNewPassword = await bcrypt.hash(newPassword, 10);
    admin.password = hashedNewPassword;
    await admin.save();

    res.status(200).json({ 
      success: true,
      message: 'Password changed successfully' 
    });
  } catch (err) {
    console.error('Password change error:', err);
    res.status(500).json({ 
      success: false,
      message: 'Error changing password',
      error: err.message 
    });
  }
};


// Logout (handled on frontend)
export const logout = (req, res) => {
  res.status(200).json({ message: 'Logged out successfully' });
};
