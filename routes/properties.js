const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const auth = require('../middleware/auth');

const prisma = new PrismaClient();

// 1. Haal alle huizen op
router.get('/', async (req, res) => {
  try {
    const properties = await prisma.property.findMany();
    res.json(properties);
  } catch (error) {
    res.status(500).send('Er ging iets mis bij het ophalen van de huizen.');
  }
});

// 2. Haal één specifiek huis op
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const property = await prisma.property.findUnique({ where: { id: id } });
    
    if (!property) return res.status(404).send('Huis niet gevonden!');
    res.json(property);
  } catch (error) {
    res.status(500).send('Er ging iets mis.');
  }
});

// 3. Maak een nieuw huis aan
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, location, pricePerNight, bedroomCount, bathRoomCount, maxGuestCount, rating, hostId } = req.body;
    
    const newProperty = await prisma.property.create({
      data: { title, description, location, pricePerNight, bedroomCount, bathRoomCount, maxGuestCount, rating, hostId }
    });
    
    res.status(201).json(newProperty);
  } catch (error) {
    res.status(500).send('Kan het huis niet aanmaken. Check of de hostId klopt!');
  }
});

// 4. Update een huis
router.put('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, location, pricePerNight, bedroomCount, bathRoomCount, maxGuestCount, rating, hostId } = req.body;
    
    const updatedProperty = await prisma.property.update({
      where: { id: id },
      data: { title, description, location, pricePerNight, bedroomCount, bathRoomCount, maxGuestCount, rating, hostId }
    });
    
    res.json(updatedProperty);
  } catch (error) {
    res.status(500).send('Kan het huis niet updaten.');
  }
});

// 5. Verwijder een huis
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProperty = await prisma.property.delete({ where: { id: id } });
    res.json({ message: 'Huis is succesvol verwijderd!', deletedProperty });
  } catch (error) {
    res.status(500).send('Kan het huis niet verwijderen.');
  }
});

module.exports = router;