const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema(
  {
    roomNumber: { type: String, required: true, unique: true, trim: true },
    floor: { type: Number, required: true, enum: [7, 8] },
    type: { type: String, required: true, enum: ['Classroom', 'Lab'] },
    capacity: { type: Number, required: true, min: 1 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Room', roomSchema);
