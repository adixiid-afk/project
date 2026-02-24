const ClassModel = require('../models/ClassModel');
const createCrudController = require('./crudControllerFactory');

const classController = createCrudController(ClassModel, { uniqueField: 'className' });

module.exports = classController;
