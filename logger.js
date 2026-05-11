const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    // Serieuze fouten (errors) komen in error.log
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    // Alles (inclusief succesmeldingen) komt in combined.log
    new winston.transports.File({ filename: 'combined.log' }),
  ],
});

// Dit zorgt ervoor dat we de berichten ook gewoon nog in onze terminal zien
logger.add(new winston.transports.Console({
  format: winston.format.simple(),
}));

module.exports = logger;