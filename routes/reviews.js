const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getReviewsService,
  getReviewByIdService,
  createReviewService,
  updateReviewService,
  deleteReviewService
} = require('../services/reviews');

router.get('/', async (req, res) => {
  try {
    const reviews = await getReviewsService();
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const review = await getReviewByIdService(req.params.id);
    if (!review) return res.status(404).json({ message: 'Review not found' });
    res.json(review);
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const newReview = await createReviewService(req.body);
    res.status(201).json(newReview);
  } catch (error) {
    res.status(400).json({ message: 'Bad request or missing data' });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const updatedReview = await updateReviewService(req.params.id, req.body);
    res.json(updatedReview);
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ message: 'Review not found' });
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await deleteReviewService(req.params.id);
    res.json({ message: 'Review successfully deleted' });
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ message: 'Review not found' });
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

module.exports = router;