const Subject = require('../models/Subject');
const createCrudController = require('./crudControllerFactory');

const subjectController = createCrudController(Subject, { uniqueField: 'subjectName' });

module.exports = subjectController;
