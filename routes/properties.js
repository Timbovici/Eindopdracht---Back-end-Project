const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getPropertiesService,
  getPropertyByIdService,
  createPropertyService,
  updatePropertyService,
  deletePropertyService
} = require('../services/properties');

router.get('/', async (req, res) => {
  try {
    const properties = await getPropertiesService(req.query);
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const property = await getPropertyByIdService(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const newProperty = await createPropertyService(req.body);
    res.status(201).json(newProperty);
  } catch (error) {
    res.status(400).json({ message: 'Bad request or missing data' });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const updatedProperty = await updatePropertyService(req.params.id, req.body);
    res.json(updatedProperty);
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ message: 'Property not found' });
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await deletePropertyService(req.params.id);
    res.json({ message: 'Property successfully deleted' });
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ message: 'Property not found' });
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

module.exports = router;