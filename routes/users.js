const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
// Hier linken we het loket aan de keuken die je net in Deel 1A hebt gemaakt!
const {
  getUsersService,
  getUserByIdService,
  createUserService,
  updateUserService,
  deleteUserService
} = require('../services/users');

router.get('/', async (req, res) => {
  try {
    const users = await getUsersService(req.query);
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const user = await getUserByIdService(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const newUser = await createUserService(req.body);
    res.status(201).json(newUser);
  } catch (error) {
    if (error.code === 'P2002') return res.status(409).json({ message: 'Username or email already exists' });
    res.status(400).json({ message: 'Bad request or missing data' });
  }
});
router.put('/:id', auth, async (req, res) => {
  try {
    const updatedUser = await updateUserService(req.params.id, req.body);
    res.json(updatedUser);
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ message: 'User not found' });
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await deleteUserService(req.params.id);
    res.json({ message: 'User successfully deleted' });
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ message: 'User not found' });
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

module.exports = router;