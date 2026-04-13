const { body } = require('express-validator');
const Tag = require('../models/Tag');
const { success, created, error } = require('../utils/response');

const tagValidation = [
  body('name').trim().isLength({ min: 1, max: 50 }).withMessage('Tag name must be 1–50 characters'),
  body('color')
    .optional()
    .matches(/^#[0-9A-Fa-f]{6}$/)
    .withMessage('Color must be a valid hex color'),
];

const getAllTags = (req, res, next) => {
  try {
    const tags = Tag.findAllByUser(req.user.id);
    return success(res, tags);
  } catch (err) {
    next(err);
  }
};

const createTag = (req, res, next) => {
  try {
    const { name, color } = req.body;
    const tag = Tag.create({ userId: req.user.id, name, color });
    return created(res, tag);
  } catch (err) {
    next(err);
  }
};

const deleteTag = (req, res, next) => {
  try {
    const deleted = Tag.delete(req.params.id, req.user.id);
    if (!deleted) return error(res, 'Tag not found', 404);
    return success(res, null, 'Tag deleted');
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllTags, createTag, deleteTag, tagValidation };