import {
    createProduct as createProductService,
    findAllProducts,
    getProductById as getProductByIdService,
    updateProduct as updateProductService,
    deleteProductById as deleteProductByIdService,
} from './product.service.js';

export const createProduct = async (req, res) => {
    const { name, price, description } = req.body || {};

    if (!name || typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ message: 'Please provide a valid product name' });
    }

    if (typeof price !== 'number' || isNaN(price) || price <= 0) {
        return res.status(400).json({ message: 'Please provide a valid positive price' });
    }

    if (!description || typeof description !== 'string' || description.trim() === '') {
        return res.status(400).json({ message: 'Please provide a valid product description' });
    }

    const result = await createProductService({
        name: name.trim(),
        price,
        description: description.trim(),
    });

    return res.status(result.statusCode).json({
        message: result.message,
        data: result.data,
    });
};

export const getAllProducts = async (req, res) => {
    const { name, description, price } = req.query;

    const where = {};
    if (name) {
        where.name = { contains: name, mode: 'insensitive' };
    }
    if (description) {
        where.description = { contains: description, mode: 'insensitive' };
    }
    if (price !== undefined) {
        const parsedPrice = Number(price);
        if (isNaN(parsedPrice)) {
            return res.status(400).json({ message: 'Please provide a valid price filter' });
        }
        where.price = { equals: parsedPrice };
    }

    let skip = Number(req.query.skip);
    if (isNaN(skip) || skip < 0) {
        skip = 0;
    }

    let take = Number(req.query.take);
    if (isNaN(take) || take <= 0) {
        take = 100;
    }
    if (take > 100) {
        take = 100;
    }

    const result = await findAllProducts(where, skip, take);
    return res.status(result.statusCode).json({
        message: result.message,
        data: result.data,
    });
};

export const getProductById = async (req, res) => {
    const productId = Number(req.params.id);
    if (!Number.isInteger(productId) || productId <= 0) {
        return res.status(400).json({ message: 'Please provide valid product id' });
    }

    const result = await getProductByIdService(productId);
    return res.status(result.statusCode).json({
        message: result.message,
        data: result.data,
    });
};

export const updateProduct = async (req, res) => {
    const productId = Number(req.params.id);
    if (!Number.isInteger(productId) || productId <= 0) {
        return res.status(400).json({ message: 'Please provide valid product id' });
    }

    const { name, price, description } = req.body || {};
    const data = {};

    if (name !== undefined) {
        if (typeof name !== 'string' || name.trim() === '') {
            return res.status(400).json({ message: 'Please provide a valid product name' });
        }
        data.name = name.trim();
    }

    if (price !== undefined) {
        if (typeof price !== 'number' || isNaN(price) || price <= 0) {
            return res.status(400).json({ message: 'Please provide a valid positive price' });
        }
        data.price = price;
    }

    if (description !== undefined) {
        if (typeof description !== 'string' || description.trim() === '') {
            return res.status(400).json({ message: 'Please provide a valid product description' });
        }
        data.description = description.trim();
    }

    if (Object.keys(data).length === 0) {
        return res.status(400).json({
            message: 'Please provide at least one valid product field (name, price, or description)',
        });
    }

    const result = await updateProductService(productId, data);
    return res.status(result.statusCode).json({
        message: result.message,
        data: result.data,
    });
};

export const deleteProductById = async (req, res) => {
    const productId = Number(req.params.id);
    if (!Number.isInteger(productId) || productId <= 0) {
        return res.status(400).json({ message: 'Please provide valid product id' });
    }

    const result = await deleteProductByIdService(productId);
    return res.status(result.statusCode).json({
        message: result.message,
        data: result.data,
    });
};
