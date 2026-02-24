const dotenv = require('dotenv');
const connectDB = require('../config/db');
const Room = require('../models/Room');
const ClassModel = require('../models/ClassModel');
const Subject = require('../models/Subject');

dotenv.config();

const seed = async () => {
  await connectDB();

  await Promise.all([Room.deleteMany({}), ClassModel.deleteMany({}), Subject.deleteMany({})]);

  await Room.insertMany([
    { roomNumber: '701', floor: 7, type: 'Classroom', capacity: 60 },
    { roomNumber: '702', floor: 7, type: 'Classroom', capacity: 55 },
    { roomNumber: '703', floor: 7, type: 'Lab', capacity: 40 },
    { roomNumber: '801', floor: 8, type: 'Classroom', capacity: 65 },
    { roomNumber: '802', floor: 8, type: 'Lab', capacity: 45 }
  ]);

  await ClassModel.insertMany([
    { className: 'BCA 1st Year', strength: 50 },
    { className: 'BCA 2nd Year', strength: 45 },
    { className: 'BCA 3rd Year', strength: 40 }
  ]);

  await Subject.insertMany([
    { subjectName: 'Programming Fundamentals', type: 'Theory', hoursPerWeek: 4 },
    { subjectName: 'Data Structures', type: 'Theory', hoursPerWeek: 4 },
    { subjectName: 'DBMS Lab', type: 'Lab', hoursPerWeek: 3 },
    { subjectName: 'Web Technology', type: 'Theory', hoursPerWeek: 3 }
  ]);

  console.log('Seed data inserted successfully');
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
