const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const TIME_SLOTS = ['09:00-10:00', '10:00-11:00', '11:00-12:00', '01:00-02:00', '02:00-03:00'];

const makeKey = (a, b) => `${a}__${b}`;

const generateTimetableEntries = (classes, subjects, rooms) => {
  const entries = [];
  const roomOccupancy = new Set();
  const classOccupancy = new Set();

  const roomsByType = {
    Theory: rooms
      .filter((room) => room.type === 'Classroom')
      .sort((a, b) => a.floor - b.floor || a.roomNumber.localeCompare(b.roomNumber)),
    Lab: rooms
      .filter((room) => room.type === 'Lab')
      .sort((a, b) => a.floor - b.floor || a.roomNumber.localeCompare(b.roomNumber))
  };

  for (const classItem of classes) {
    const subjectQueue = subjects.flatMap((subject) =>
      Array.from({ length: subject.hoursPerWeek }, () => subject)
    );

    for (const subject of subjectQueue) {
      let allocated = false;

      for (const day of DAYS) {
        if (allocated) break;

        for (const timeSlot of TIME_SLOTS) {
          const classSlotKey = makeKey(makeKey(classItem.className, day), timeSlot);
          if (classOccupancy.has(classSlotKey)) {
            continue;
          }

          const eligibleRoom = roomsByType[subject.type].find((room) => {
            if (room.capacity < classItem.strength) return false;
            const roomSlotKey = makeKey(makeKey(room.roomNumber, day), timeSlot);
            return !roomOccupancy.has(roomSlotKey);
          });

          if (!eligibleRoom) {
            continue;
          }

          const roomSlotKey = makeKey(makeKey(eligibleRoom.roomNumber, day), timeSlot);
          roomOccupancy.add(roomSlotKey);
          classOccupancy.add(classSlotKey);

          entries.push({
            className: classItem.className,
            subject: subject.subjectName,
            subjectType: subject.type,
            roomNumber: eligibleRoom.roomNumber,
            floor: eligibleRoom.floor,
            day,
            timeSlot
          });

          allocated = true;
          break;
        }
      }
    }
  }

  return entries;
};

module.exports = { DAYS, TIME_SLOTS, generateTimetableEntries };
