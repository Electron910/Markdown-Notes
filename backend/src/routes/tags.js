const express = require('express');
const router = express.Router();
const { getAllTags, createTag, deleteTag, tagValidation } = require('../controllers/tagsController');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

router.use(authenticate);

router.get('/', getAllTags);
router.post('/', tagValidation, validate, createTag);
router.delete('/:id', deleteTag);

module.exports = router;