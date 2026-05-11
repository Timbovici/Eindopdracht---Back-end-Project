const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const auth = require('../middleware/auth'); // <-- De uitsmijter

const prisma = new PrismaClient();

// GET ALL (Geen polsbandje nodig)
router.get('/', async (req, res) => {
  try { res.json(await prisma.user.findMany()); } 
  catch (error) { res.status(500).send('Fout bij ophalen gebruikers.'); }
});

// GET ONE (Geen polsbandje nodig)
router.get('/:id', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.params.id } });
    if (!user) return res.status(404).send('Gebruiker niet gevonden!');
    res.json(user);
  } catch (error) { res.status(500).send('Fout bij ophalen gebruiker.'); }
});

// CREATE - REGISTREREN (Geen polsbandje nodig, anders kan niemand lid worden!)
router.post('/', async (req, res) => {
  try {
    const { username, password, name, email, phoneNumber, pictureUrl } = req.body;
    const newUser = await prisma.user.create({
      data: { username, password, name, email, phoneNumber, pictureUrl }
    });
    res.status(201).json(newUser);
  } catch (error) { res.status(500).send('Kan de gebruiker niet aanmaken.'); }
});

// UPDATE (Wel polsbandje nodig)
router.put('/:id', auth, async (req, res) => {
  try {
    const { username, password, name, email, phoneNumber, pictureUrl } = req.body;
    const updatedUser = await prisma.user.update({
      where: { id: req.params.id },
      data: { username, password, name, email, phoneNumber, pictureUrl }
    });
    res.json(updatedUser);
  } catch (error) { res.status(500).send('Kan de gebruiker niet updaten.'); }
});

// DELETE (Wel polsbandje nodig)
router.delete('/:id', auth, async (req, res) => {
  try {
    const deletedUser = await prisma.user.delete({ where: { id: req.params.id } });
    res.json({ message: 'Gebruiker succesvol verwijderd!', deletedUser });
  } catch (error) { res.status(500).send('Kan de gebruiker niet verwijderen.'); }
});

module.exports = router;