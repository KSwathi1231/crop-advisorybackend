import jwt from 'jsonwebtoken';

if (!process.env.JWT_SECRET) {
  // Don't throw here to allow local development without an env file.
  // Use a clear warning and a development fallback secret.
  console.warn('Warning: JWT_SECRET is not set. Using development fallback secret. Set JWT_SECRET in environment for production.');
  process.env.JWT_SECRET = 'dev_secret_change_me';
}

export const generateToken = (user) => {
  try {
    return jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
  } catch (err) {
    console.error('generateToken error:', err);
    throw err;
  }
};
