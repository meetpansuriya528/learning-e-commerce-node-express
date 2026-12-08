import jwt from 'jsonwebtoken';
import { verifyUserExistance } from './auth.service.js';

export const authentication = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Authorization token missing or invalid' });
    }

    try {
        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;

        const userId = Number(req.user.userId)
        const userExistance = await verifyUserExistance(userId);
        if (userExistance.statusCode !== 200) {
            return res.status(userExistance.statusCode).json({ message: userExistance.message })
        }
        next();
    }
    catch (error) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
}

export const authorization = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: 'Access denied: Insufficient permissions' });
        }
        next();
    }
}