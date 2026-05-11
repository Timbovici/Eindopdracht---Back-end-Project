const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 1. Check of er überhaupt een token is meegestuurd
  if (!authHeader) {
    return res.status(401).json({ message: 'Geen toegang: je mist een token!' });
  }

  // 2. Newman/Postman stuurt vaak "Bearer <token>". We knippen "Bearer " eraf.
  const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader;

  // 3. Controleer het token
  try {
    const decoded = jwt.verify(token, process.env.AUTH_SECRET_KEY);
    req.user = decoded; // Gegevens onthouden
    next(); // Laat de test-robot door!
  } catch (error) {
    return res.status(401).json({ message: 'Ongeldig token!' });
  }
};

module.exports = auth;