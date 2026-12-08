import express from 'express';
import { authentication } from '../auth/auth.middleware.js'
import { createPurchase } from './purchase.controller.js';

const router = express.Router();

router.post('/', authentication, createPurchase);

export default router;