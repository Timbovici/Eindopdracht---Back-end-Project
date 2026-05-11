const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const auth = require('../middleware/auth'); // <-- De uitsmijter

const prisma = new PrismaClient();

// GET ALL
router.get('/', async (req, res) => {
  try { res.json(await prisma.booking.findMany()); } 
  catch (error) { res.status(500).send('Fout bij ophalen boekingen.'); }
});

// GET ONE
router.get('/:id', async (req, res) => {
  try {
    const booking = await prisma.booking.findUnique({ where: { id: req.params.id } });
    if (!booking) return res.status(404).send('Boeking niet gevonden!');
    res.json(booking);
  } catch (error) { res.status(500).send('Fout bij ophalen boeking.'); }
});

// CREATE
router.post('/', auth, async (req, res) => {
  try {
    const { userId, propertyId, checkinDate, checkoutDate, numberOfGuests, totalPrice, bookingStatus } = req.body;
    const newBooking = await prisma.booking.create({
      data: { userId, propertyId, checkinDate, checkoutDate, numberOfGuests, totalPrice, bookingStatus }
    });
    res.status(201).json(newBooking);
  } catch (error) { res.status(500).send('Kan boeking niet aanmaken.'); }
});

// UPDATE
router.put('/:id', auth, async (req, res) => {
  try {
    const { userId, propertyId, checkinDate, checkoutDate, numberOfGuests, totalPrice, bookingStatus } = req.body;
    const updatedBooking = await prisma.booking.update({
      where: { id: req.params.id },
      data: { userId, propertyId, checkinDate, checkoutDate, numberOfGuests, totalPrice, bookingStatus }
    });
    res.json(updatedBooking);
  } catch (error) { res.status(500).send('Kan boeking niet updaten.'); }
});

// DELETE
router.delete('/:id', auth, async (req, res) => {
  try {
    const deletedBooking = await prisma.booking.delete({ where: { id: req.params.id } });
    res.json({ message: 'Boeking verwijderd!', deletedBooking });
  } catch (error) { res.status(500).send('Kan boeking niet verwijderen.'); }
});

module.exports = router;