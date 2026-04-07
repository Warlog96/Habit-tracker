const express = require('express');
const router = express.Router();
const HabitController = require('../controllers/habitController');
const { authenticate } = require('../middleware/auth');
const { validateHabit } = require('../middleware/validate');

// All habit routes are protected
router.use(authenticate);

router.post('/', validateHabit, HabitController.create);
router.get('/', HabitController.getAll);
router.put('/:id', validateHabit, HabitController.update);
router.delete('/:id', HabitController.delete);

module.exports = router;
