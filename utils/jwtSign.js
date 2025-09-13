const jwt = require('jsonwebtoken');

const signPaymentJWT = (payload) => {
  return jwt.sign(payload, process.env.PG_KEY);
};

module.exports = { signPaymentJWT };