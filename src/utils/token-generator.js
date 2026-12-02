import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

const secretKey = process.env.JWT_SECRET_KEY;

// genero un JWT con vencimiento d 1 hora
export const generateToken = (userData) => {
  const payload = {
    id: userData.id,
    email: userData.email,
  };
  return jwt.sign(payload, secretKey, { expiresIn: '1h' });
};
