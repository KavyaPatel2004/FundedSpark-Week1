import crypto from 'crypto';
import User from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';
import { validateLoginInput, validateRegistrationInput } from '../utils/validators.js';

/**
 * POST /api/auth/register
 * Validates input, hashes password with bcrypt (10 salt rounds via User model),
 * persists user, and returns { token, user }.
 */
export const register = async (req, res, next) => {
  try {
    const { name, email, password, country } = req.body || {};

    const validation = validateRegistrationInput({ name, email, password, country });
    if (!validation.valid) {
      return res.status(400).json({
        message: validation.errors[0],
        errors: validation.errors,
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({
        message: 'An account with this email already exists.',
      });
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      country: country.trim(),
      role: 'trader',
    });

    const token = generateToken(user);

    return res.status(201).json({
      token,
      user: user.toSafeObject(),
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        message: 'An account with this email already exists.',
      });
    }
    return next(err);
  }
};

/**
 * POST /api/auth/login
 * Validates credentials against bcrypt hash and issues a 24h JWT.
 * Returns { token, user } on success, 401 on invalid credentials.
 */
export const login = async (req, res, next) => {
  try {
    const { email, password, portal } = req.body || {};

    const validation = validateLoginInput({ email, password });
    if (!validation.valid) {
      return res.status(401).json({
        message: 'Invalid email or password.',
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select('+password');

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password.',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid email or password.',
      });
    }

    if (portal && ['trader', 'admin'].includes(portal) && user.role !== portal) {
      return res.status(401).json({
        message: `Access denied for the ${portal} portal with these credentials.`,
      });
    }

    const token = generateToken(user);

    return res.status(200).json({
      token,
      user: user.toSafeObject(),
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * POST /api/auth/forgot-password
 * Generates a reset token without leaking whether an email is registered.
 */
export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body || {};
    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({
        message: 'Please provide a valid email address.',
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });

    if (user) {
      const rawToken = crypto.randomBytes(32).toString('hex');
      user.resetPasswordToken = crypto.createHash('sha256').update(rawToken).digest('hex');
      user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000);
      await user.save({ validateBeforeSave: false });
    }

    return res.status(200).json({
      message:
        'If an account exists for that email address, password reset instructions have been sent.',
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * GET /api/auth/me
 * Returns the authenticated user's profile from the verified JWT.
 */
export const getCurrentUser = async (req, res) => {
  return res.status(200).json({
    user: req.user.toSafeObject(),
  });
};
