const express = require('express');
const {
  generateTimetable,
  getAllEntries,
  getByClass,
  getByRoom,
  deleteAll
} = require('../controllers/timetableController');

const router = express.Router();

router.post('/generate', generateTimetable);
router.get('/timetable', getAllEntries);
router.get('/timetable/class/:className', getByClass);
router.get('/timetable/room/:roomNumber', getByRoom);
router.delete('/timetable', deleteAll);

module.exports = router;
