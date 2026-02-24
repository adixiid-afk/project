const Room = require('../models/Room');
const createCrudController = require('./crudControllerFactory');

const roomController = createCrudController(Room, {
  uniqueField: 'roomNumber',
  customValidation: (payload) => {
    if (payload.floor && ![7, 8].includes(payload.floor)) {
      return 'Only floors 7 and 8 are allowed';
    }
    return null;
  }
});

module.exports = roomController;
