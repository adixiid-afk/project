const mongoose = require('mongoose');

const timetableEntrySchema = new mongoose.Schema(
  {
    className: { type: String, required: true, index: true },
    subject: { type: String, required: true },
    subjectType: { type: String, required: true, enum: ['Theory', 'Lab'] },
    roomNumber: { type: String, required: true, index: true },
    floor: { type: Number, required: true, enum: [7, 8] },
    day: { type: String, required: true },
    timeSlot: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('TimetableEntry', timetableEntrySchema);
