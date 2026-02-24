const createCrudController = (Model, options = {}) => {
  const { uniqueField, customValidation } = options;

  const createItem = async (req, res) => {
    try {
      if (customValidation) {
        const validationError = customValidation(req.body);
        if (validationError) {
          return res.status(400).json({ message: validationError });
        }
      }

      if (uniqueField) {
        const existing = await Model.findOne({ [uniqueField]: req.body[uniqueField] });
        if (existing) {
          return res.status(400).json({ message: `${uniqueField} must be unique` });
        }
      }

      const item = await Model.create(req.body);
      return res.status(201).json(item);
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };

  const getItems = async (_req, res) => {
    try {
      const items = await Model.find().sort({ createdAt: -1 });
      return res.json(items);
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };

  const updateItem = async (req, res) => {
    try {
      if (customValidation) {
        const validationError = customValidation(req.body);
        if (validationError) {
          return res.status(400).json({ message: validationError });
        }
      }

      if (uniqueField && req.body[uniqueField]) {
        const existing = await Model.findOne({
          [uniqueField]: req.body[uniqueField],
          _id: { $ne: req.params.id }
        });
        if (existing) {
          return res.status(400).json({ message: `${uniqueField} must be unique` });
        }
      }

      const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
      });

      if (!item) {
        return res.status(404).json({ message: 'Item not found' });
      }

      return res.json(item);
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };

  const deleteItem = async (req, res) => {
    try {
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) {
        return res.status(404).json({ message: 'Item not found' });
      }
      return res.json({ message: 'Deleted successfully' });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };

  return { createItem, getItems, updateItem, deleteItem };
};

module.exports = createCrudController;
