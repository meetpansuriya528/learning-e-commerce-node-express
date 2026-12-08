import express from 'express';
import { authentication, authorization } from './auth.middleware.js';
import { registerUser, createAdmin, loginUser } from './auth.controller.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/create-admin', authentication, authorization('admin'), createAdmin);
router.post('/login', loginUser);

export default router;
