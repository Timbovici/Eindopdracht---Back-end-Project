const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const auth = require('../middleware/auth'); // <-- De uitsmijter

const prisma = new PrismaClient();

// GET ALL
router.get('/', async (req, res) => {
  try { res.json(await prisma.review.findMany()); } 
  catch (error) { res.status(500).send('Fout bij ophalen reviews.'); }
});

// GET ONE
router.get('/:id', async (req, res) => {
  try {
    const review = await prisma.review.findUnique({ where: { id: req.params.id } });
    if (!review) return res.status(404).send('Review niet gevonden!');
    res.json(review);
  } catch (error) { res.status(500).send('Fout bij ophalen review.'); }
});

// CREATE
router.post('/', auth, async (req, res) => {
  try {
    const { userId, propertyId, rating, comment } = req.body;
    const newReview = await prisma.review.create({
      data: { userId, propertyId, rating, comment }
    });
    res.status(201).json(newReview);
  } catch (error) { res.status(500).send('Kan review niet aanmaken.'); }
});

// UPDATE
router.put('/:id', auth, async (req, res) => {
  try {
    const { userId, propertyId, rating, comment } = req.body;
    const updatedReview = await prisma.review.update({
      where: { id: req.params.id },
      data: { userId, propertyId, rating, comment }
    });
    res.json(updatedReview);
  } catch (error) { res.status(500).send('Kan review niet updaten.'); }
});

// DELETE
router.delete('/:id', auth, async (req, res) => {
  try {
    const deletedReview = await prisma.review.delete({ where: { id: req.params.id } });
    res.json({ message: 'Review verwijderd!', deletedReview });
  } catch (error) { res.status(500).send('Kan review niet verwijderen.'); }
});

module.exports = router;
