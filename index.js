const express = require('express');
const app = express();
const port = 3000;
const logger = require('./logger');
const Sentry = require('@sentry/node');

// Sentry opstarten met de link uit je .env bestand
Sentry.init({
  dsn: process.env.SENTRY_DSN,
});

// Dit zorgt dat we JSON begrijpen
app.use(express.json());
// Middleware voor het loggen van de tijdsduur (Punt 11)
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    // We gebruiken onze bestaande Winston logger hiervoor!
    logger.info(`[${req.method}] ${req.originalUrl} duurde ${duration}ms`);
  });
  next();
});

// 1. We importeren onze loketten
const usersRouter = require('./routes/users');
const propertiesRouter = require('./routes/properties');
const hostsRouter = require('./routes/hosts');
const bookingsRouter = require('./routes/bookings');
const reviewsRouter = require('./routes/reviews');
const loginRouter = require('./routes/login');


// 2. We plaatsen bordjes in de hal die mensen naar het juiste loket wijzen
// Als iemand naar '/users' gaat, stuur ze dan naar het usersRouter bestand!
app.use('/users', usersRouter);
app.use('/properties', propertiesRouter);
app.use('/hosts', hostsRouter);
app.use('/bookings', bookingsRouter);
app.use('/reviews', reviewsRouter);
app.use('/login', loginRouter);

// De standaard voordeur
app.get('/', (req, res) => {
  res.send('Hallo Wereld! De Booking API receptie is geopend! 🛎️');
});
// Sentry error handler (moet na al je app.use routes komen!)
Sentry.setupExpressErrorHandler(app);
// De globale error handler (Punt 12)
app.use((err, req, res, next) => {
  // We loggen de fout ook nog even lokaal in Winston
  logger.error(`Onverwachte fout: ${err.message}`);
  
  // De verplichte foutmelding naar de gebruiker
  res.status(500).json({ 
    message: 'An error occurred on the server, please double-check your request!' 
  });
});

// Start de server
app.listen(3000, () => {
  logger.info('🚀 Server draait met succes op http://localhost:3000');
});