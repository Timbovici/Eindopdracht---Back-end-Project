const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getHostsService,
  getHostByIdService,
  createHostService,
  updateHostService,
  deleteHostService
} = require('../services/hosts');

router.get('/', async (req, res) => {
  try {
    const hosts = await getHostsService(req.query);
    res.json(hosts);
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const host = await getHostByIdService(req.params.id);
    if (!host) return res.status(404).json({ message: 'Host not found' });
    res.json(host);
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const newHost = await createHostService(req.body);
    res.status(201).json(newHost);
  } catch (error) {
  
    res.status(400).json({ message: 'Bad request or missing data' });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const updatedHost = await updateHostService(req.params.id, req.body);
    res.json(updatedHost);
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ message: 'Host not found' });
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await deleteHostService(req.params.id);
    res.json({ message: 'Host successfully deleted' });
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ message: 'Host not found' });
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

module.exports = router;