import {generateToken} from '../utils/token-generator.js';

// Creo un usr y pass ficticio para el login
const defaultUser = {
  id: 1,
  email: 'user@example.com',
  password: 'password123'
};

// valida el token JWT y devuelve el usuario si es válido
export const login = async ({ email, password }) => {
    if (email !== defaultUser.email || password !== defaultUser.password) {
        return { error: 'Invalid email or password' };
    }
    return generateToken({id: defaultUser.id, email: defaultUser.email});

};
