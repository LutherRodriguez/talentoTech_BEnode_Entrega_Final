import * as authService from '../services/auth.services.js';

export const login = async (req, res) => {
  try {
    const { email, password } = req.body ?? {};
    if ( !email || !password) {
        return res.status(400).json({ message: 'Email y password son obligatorios' });
    }
    const token = await authService.login({email, password});
    if (!token) {
        return res.status(401).json({ message: 'Credenciales inválidas' });
    }
    res.status(200).json({ token });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ message: 'Error de inicio de sesión' });
  }
};

