const { body, query, param } = require('express-validator');
const Note = require('../models/Note');
const NoteVersion = require('../models/NoteVersion');
const { success, created, error, paginated } = require('../utils/response');

const noteValidation = [
  body('title').optional().trim().isLength({ max: 255 }).withMessage('Title too long'),
  body('content').optional().isString().withMessage('Content must be a string'),
];

const getAllNotes = (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 20));
    const search = req.query.search || '';
    const tagId = req.query.tagId || '';

    const { notes, total } = Note.findAllByUser(req.user.id, { page, limit, search, tagId });

    return paginated(res, notes, {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNext: page * limit < total,
      hasPrev: page > 1,
    });
  } catch (err) {
    next(err);
  }
};

const getNoteById = (req, res, next) => {
  try {
    const note = Note.findById(req.params.id, req.user.id);
    if (!note) return error(res, 'Note not found', 404);
    return success(res, note);
  } catch (err) {
    next(err);
  }
};

const createNote = (req, res, next) => {
  try {
    const { title, content, tagIds } = req.body;
    const note = Note.create({ userId: req.user.id, title, content });

    if (tagIds?.length) {
      Note.setTags(note.id, tagIds);
    }

    NoteVersion.save(note.id, { title: note.title, content: note.content });

    const freshNote = Note.findById(note.id, req.user.id);
    return created(res, freshNote);
  } catch (err) {
    next(err);
  }
};

const updateNote = (req, res, next) => {
  try {
    const { title, content, isPinned, tagIds } = req.body;
    const existing = Note.findById(req.params.id, req.user.id);

    if (!existing) return error(res, 'Note not found', 404);

    const updated = Note.update(req.params.id, req.user.id, { title, content, isPinned });

    if (tagIds !== undefined) {
      Note.setTags(req.params.id, tagIds);
    }

    if (title !== undefined || content !== undefined) {
      NoteVersion.save(req.params.id, {
        title: updated.title,
        content: updated.content,
      });
    }

    const freshNote = Note.findById(req.params.id, req.user.id);
    return success(res, freshNote, 'Note updated');
  } catch (err) {
    next(err);
  }
};

const deleteNote = (req, res, next) => {
  try {
    const deleted = Note.delete(req.params.id, req.user.id);
    if (!deleted) return error(res, 'Note not found', 404);
    return success(res, null, 'Note deleted');
  } catch (err) {
    next(err);
  }
};

const getNoteVersions = (req, res, next) => {
  try {
    const note = Note.findById(req.params.id, req.user.id);
    if (!note) return error(res, 'Note not found', 404);

    const versions = NoteVersion.getVersions(req.params.id);
    return success(res, versions);
  } catch (err) {
    next(err);
  }
};

const restoreVersion = (req, res, next) => {
  try {
    const note = Note.findById(req.params.id, req.user.id);
    if (!note) return error(res, 'Note not found', 404);

    const version = NoteVersion.getVersion(req.params.id, req.params.versionId);
    if (!version) return error(res, 'Version not found', 404);

    Note.update(req.params.id, req.user.id, {
      title: version.title,
      content: version.content,
    });

    NoteVersion.save(req.params.id, { title: version.title, content: version.content });

    const restored = Note.findById(req.params.id, req.user.id);
    return success(res, restored, 'Version restored');
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
  getNoteVersions,
  restoreVersion,
  noteValidation,
};