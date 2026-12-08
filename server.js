import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './Modules/auth/auth.routes.js';
import productRoutes from './Modules/product/product.routes.js';
import purchaseRoutes from './Modules/purchases/purchase.routes.js'

dotenv.config();

//Creates an Express application. The express() function is a top-level function exported by the express module.
const app = express();

//This is a built-in middleware function in Express. It parses incoming requests with JSON payloads and is based on body-parser.
app.use(express.json());

//module mapping
app.use('/auth', authRoutes);
app.use('/products', productRoutes);
app.use('/purchase', purchaseRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
    return res.status(404).json({ message: 'Route not found' });
});

// Global error handler (e.g. malformed JSON body)
app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ message: 'Invalid JSON payload' });
    }
    return res.status(500).json({ message: 'Internal server error' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});