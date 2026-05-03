const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const tokenHeader = req.header('x-auth-token') || req.header('authorization');
  const token = tokenHeader?.startsWith('Bearer ') ? tokenHeader.split(' ')[1] : tokenHeader;

  // Check if no token
  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  // Verify token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

module.exports = auth;