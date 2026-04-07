const express = require('express');
const router = express.Router();
const DailyLogController = require('../controllers/dailyLogController');
const { authenticate } = require('../middleware/auth');

// All log routes are protected
router.use(authenticate);

router.post('/checkin', DailyLogController.submitCheckIn);
router.post('/toggle/:habitId', DailyLogController.toggleHabit);
router.get('/today', DailyLogController.getTodayLogs);
router.get('/heatmap', DailyLogController.getHeatmap);
router.get('/moods', DailyLogController.getMoods);
router.get('/dashboard', DailyLogController.getDashboard);

module.exports = router;
