const express = require('express');
const router = express.Router();
const sectionController = require('../controllers/sectionController');

router.get('/', sectionController.getAllSections);
router.get('/:sectionId', sectionController.getSectionById);
router.post('/', sectionController.createSection);
router.patch('/:sectionId', sectionController.updateSectionStatus);

module.exports = router;
