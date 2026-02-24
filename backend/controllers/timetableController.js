const ClassModel = require('../models/ClassModel');
const Room = require('../models/Room');
const Subject = require('../models/Subject');
const TimetableEntry = require('../models/TimetableEntry');
const { generateTimetableEntries } = require('../services/timetableGenerator');

const generateTimetable = async (_req, res) => {
  try {
    const [classes, subjects, rooms] = await Promise.all([
      ClassModel.find(),
      Subject.find(),
      Room.find()
    ]);

    if (!classes.length || !subjects.length || !rooms.length) {
      return res.status(400).json({
        message: 'Please add classes, subjects, and rooms before generating timetable.'
      });
    }

    const generatedEntries = generateTimetableEntries(classes, subjects, rooms);

    if (!generatedEntries.length) {
      return res.status(400).json({ message: 'Unable to generate timetable with given constraints.' });
    }

    await TimetableEntry.deleteMany({});
    await TimetableEntry.insertMany(generatedEntries);

    return res.status(201).json({
      message: 'Timetable generated successfully',
      generatedCount: generatedEntries.length
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getAllEntries = async (req, res) => {
  try {
    const { className, roomNumber, day } = req.query;
    const filter = {};

    if (className) filter.className = className;
    if (roomNumber) filter.roomNumber = roomNumber;
    if (day) filter.day = day;

    const entries = await TimetableEntry.find(filter).sort({ day: 1, timeSlot: 1, className: 1 });
    return res.json(entries);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getByClass = async (req, res) => {
  try {
    const entries = await TimetableEntry.find({ className: req.params.className }).sort({
      day: 1,
      timeSlot: 1
    });
    return res.json(entries);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getByRoom = async (req, res) => {
  try {
    const entries = await TimetableEntry.find({ roomNumber: req.params.roomNumber }).sort({
      day: 1,
      timeSlot: 1
    });
    return res.json(entries);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const deleteAll = async (_req, res) => {
  try {
    await TimetableEntry.deleteMany({});
    return res.json({ message: 'All timetable entries deleted' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { generateTimetable, getAllEntries, getByClass, getByRoom, deleteAll };
