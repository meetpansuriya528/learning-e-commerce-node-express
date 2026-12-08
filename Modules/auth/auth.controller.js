import { registerUser as registerUserService, loginUser as loginUserService } from './auth.service.js';

export const registerUser = async (req, res) => {
    const { email, password } = req.body || {};

    if (!email || typeof email !== 'string' || !email.includes('@')) {
        return res.status(400).json({ message: 'Please enter a valid email address' });
    }

    if (!password || typeof password !== 'string' || password.length < 6) {
        return res.status(400).json({ message: 'Please enter a valid password' });
    }

    const result = await registerUserService({ email, password });
    return res.status(result.statusCode).json({
        message: result.message,
        data: result.data,
    });
};

export const createAdmin = async (req, res) => {
    const { email, password } = req.body || {};

    if (!email || typeof email !== 'string' || !email.includes('@')) {
        return res.status(400).json({ message: 'Please enter a valid email address' });
    }

    if (!password || typeof password !== 'string' || password.length < 6) {
        return res.status(400).json({ message: 'Please enter a valid password' });
    }

    const result = await registerUserService({
        email,
        password,
        role: 'admin',
    });
    return res.status(result.statusCode).json({
        message: result.message,
        data: result.data,
    });
};

export const loginUser = async (req, res) => {
    const { email, password } = req.body || {};

    if (!email || typeof email !== 'string' || !email.includes('@')) {
        return res.status(400).json({ message: 'Please enter a valid email address' });
    }

    if (!password || typeof password !== 'string') {
        return res.status(400).json({ message: 'Please enter a valid password' });
    }

    const result = await loginUserService({ email, password });
    return res.status(result.statusCode).json({
        message: result.message,
        data: result.data,
    });
};
