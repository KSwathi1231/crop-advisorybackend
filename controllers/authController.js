import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import { generateToken } from '../utils/tokenUtils.js';

const allowedAdmins = ['kancharlaswathi2005@gmail.com', 'konapuramp04@gmail.com','kancharlaswathi2003@gmail.com'];

const validRoles = ['admin', 'farmer'];

export const register = async (req, res) => {
  try {
    let { name, phone, acres, role, email, password } = req.body || {};

    if (!email || !password || !role) {
      return res.status(400).json({ success: false, message: 'Email, password and role are required' });
    }

    // normalize and validate
    const normalizedEmail = String(email).trim().toLowerCase();
    role = String(role).trim().toLowerCase();

    if (!validRoles.includes(role)) {
      return res.status(400).json({ success: false, message: 'Invalid role' });
    }

    if (role === 'admin' && !allowedAdmins.includes(normalizedEmail)) {
      return res.status(403).json({ success: false, message: 'Only authorized admins can register' });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(String(password), 10);
    const user = new User({ name, phone, acres, role, email: normalizedEmail, password: hashedPassword });
    await user.save();

    const token = generateToken(user);
    res.status(201).json({ success: true, message: 'User registered', token, role: user.role });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ success: false, message: 'Registration failed' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ success: false, error: 'Email and password required' });

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });

    const isMatch = await bcrypt.compare(String(password), user.password);
    if (!isMatch) return res.status(401).json({ success: false, error: 'Invalid credentials' });

    const token = generateToken(user);
    res.json({ success: true, token, role: user.role });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, error: 'Login failed' });
  }
};