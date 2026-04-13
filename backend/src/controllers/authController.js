const jwt = require('jsonwebtoken');
const { body } = require('express-validator');
const User = require('../models/User');
const { success, created, error } = require('../utils/response');

const signToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

const signupValidation = [
  body('username')
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be 3–30 characters')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username can only contain letters, numbers, and underscores'),
  body('email').isEmail().normalizeEmail().withMessage('Invalid email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
];

const loginValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Invalid email'),
  body('password').notEmpty().withMessage('Password is required'),
];

const signup = (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    if (User.findByEmail(email)) {
      return error(res, 'Email already registered', 409);
    }

    if (User.findByUsername(username)) {
      return error(res, 'Username already taken', 409);
    }

    const user = User.create({ username, email, password });
    const token = signToken(user.id);

    return created(res, { user, token }, 'Account created successfully');
  } catch (err) {
    next(err);
  }
};

const login = (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = User.findByEmail(email);

    if (!user || !User.verifyPassword(password, user.password_hash)) {
      return error(res, 'Invalid email or password', 401);
    }

    const { password_hash, ...safeUser } = user;
    const token = signToken(user.id);

    return success(res, { user: safeUser, token }, 'Logged in successfully');
  } catch (err) {
    next(err);
  }
};

const getMe = (req, res) => {
  return success(res, { user: req.user });
};

module.exports = { signup, login, getMe, signupValidation, loginValidation };