const express = require('express');
const router = express.Router();
const {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
  getNoteVersions,
  restoreVersion,
  noteValidation,
} = require('../controllers/notesController');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

router.use(authenticate);

router.get('/', getAllNotes);
router.post('/', noteValidation, validate, createNote);
router.get('/:id', getNoteById);
router.put('/:id', noteValidation, validate, updateNote);
router.delete('/:id', deleteNote);
router.get('/:id/versions', getNoteVersions);
router.post('/:id/versions/:versionId/restore', restoreVersion);

module.exports = router;