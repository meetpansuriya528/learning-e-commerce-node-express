import express from 'express';
import { authentication, authorization } from '../auth/auth.middleware.js';
import {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProductById,
} from './product.controller.js';

const router = express.Router();

router.post('/', authentication, authorization("admin"), createProduct);
router.get('/', authentication, getAllProducts);
router.get('/:id', authentication, getProductById);
router.put('/:id', authentication, authorization("admin"), updateProduct);
router.delete('/:id', authentication, authorization("admin"), deleteProductById);

export default router;
