const express = require('express');
const router = express.Router();
const playbookController = require('../controllers/playbookController');

router.get('/', playbookController.getPlaybooks);
router.get('/:id', playbookController.getPlaybookById);
router.post('/', playbookController.createPlaybook);
router.put('/:id', playbookController.updatePlaybook);

module.exports = router;
