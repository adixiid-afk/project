const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema(
  {
    subjectName: { type: String, required: true, unique: true, trim: true },
    type: { type: String, required: true, enum: ['Theory', 'Lab'] },
    hoursPerWeek: { type: Number, required: true, min: 1, max: 30 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Subject', subjectSchema);
