const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

router.post('/', async (req, res) => {
  const { username, password } = req.body;

  try {
    // 1. Zoek de gebruiker in de database
    const user = await prisma.user.findUnique({
      where: { username: username }
    });

    // 2. Bestaat de gebruiker niet? Of klopt het wachtwoord niet? 
    // (Let op: voor deze opdracht houden we het simpel en vergelijken we de tekst direct. In echte apps moet je wachtwoorden 'hashen')
    if (!user || user.password !== password) {
      return res.status(401).send('Ongeldige inloggegevens!');
    }

    // 3. Alles klopt! We maken een 'polsbandje' (token)
    const token = jwt.sign(
      { userId: user.id }, // Welke info stoppen we in het polsbandje?
      process.env.AUTH_SECRET_KEY, // Onze geheime stempel
      { expiresIn: '1h' } // Het polsbandje is 1 uur geldig
    );

    // 4. Geef het polsbandje aan de bezoeker
    res.json({ message: 'Succesvol ingelogd!', token: token });

  } catch (error) {
    console.error(error);
    res.status(500).send('Er ging iets mis tijdens het inloggen.');
  }
});

module.exports = router;