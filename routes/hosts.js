const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const auth = require('../middleware/auth'); // <-- De uitsmijter

const prisma = new PrismaClient();

// GET ALL (Geen polsbandje nodig)
router.get('/', async (req, res) => {
  try { res.json(await prisma.host.findMany()); } 
  catch (error) { res.status(500).send('Fout bij ophalen hosts.'); }
});

// GET ONE (Geen polsbandje nodig)
router.get('/:id', async (req, res) => {
  try {
    const host = await prisma.host.findUnique({ where: { id: req.params.id } });
    if (!host) return res.status(404).send('Host niet gevonden!');
    res.json(host);
  } catch (error) { res.status(500).send('Fout bij ophalen host.'); }
});

// CREATE (Wel polsbandje nodig)
router.post('/', auth, async (req, res) => {
  try {
    const { username, password, name, email, phoneNumber, pictureUrl, aboutMe } = req.body;
    const newHost = await prisma.host.create({
      data: { username, password, name, email, phoneNumber, pictureUrl, aboutMe }
    });
    res.status(201).json(newHost);
  } catch (error) { res.status(500).send('Kan host niet aanmaken.'); }
});

// UPDATE (Wel polsbandje nodig)
router.put('/:id', auth, async (req, res) => {
  try {
    const { username, password, name, email, phoneNumber, pictureUrl, aboutMe } = req.body;
    const updatedHost = await prisma.host.update({
      where: { id: req.params.id },
      data: { username, password, name, email, phoneNumber, pictureUrl, aboutMe }
    });
    res.json(updatedHost);
  } catch (error) { res.status(500).send('Kan host niet updaten.'); }
});

// DELETE (Wel polsbandje nodig)
router.delete('/:id', auth, async (req, res) => {
  try {
    const deletedHost = await prisma.host.delete({ where: { id: req.params.id } });
    res.json({ message: 'Host verwijderd!', deletedHost });
  } catch (error) { res.status(500).send('Kan host niet verwijderen.'); }
});

module.exports = router;