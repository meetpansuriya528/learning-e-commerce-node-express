import prisma from '../../prisma.js';

export const createProduct = async (productData) => {
    try {
        const productDetails = await prisma.product.create({ data: productData });
        return { statusCode: 201, message: "Product created successfully", data: { productDetails }, error: null };
    }
    catch (error) {
        return { statusCode: 500, message: "Internal server error", data: null, error };
    }
};

export const findAllProducts = async (where = {}, skip = 0, take = 100) => {
    try {
        const products = await prisma.product.findMany({ where, take, skip });
        const totalCount = await prisma.product.count({ where });

        return { statusCode: 200, message: "Products fetched successfully", data: { products, totalCount }, error: null };
    }
    catch (error) {
        return { statusCode: 500, message: "Internal server error", data: null, error };
    }
};

export const getProductById = async (id) => {
    try {
        const productDetails = await prisma.product.findUnique({ where: { id } });
        if (!productDetails) {
            return { statusCode: 404, message: "Product not found", data: null, error: null };
        }
        return { statusCode: 200, message: "Product details fetched successfully", data: { productDetails }, error: null };
    }
    catch (error) {
        return { statusCode: 500, message: "Internal server error", data: null, error };
    }
};

export const updateProduct = async (id, productData) => {
    try {
        const product = await prisma.product.update({
            where: { id },
            data: productData,
        });
        return { statusCode: 200, message: "Product updated successfully", data: { product }, error: null };
    }
    catch (error) {
        if (error.code === "P2025") {
            return { statusCode: 404, message: "Product not found", data: null, error: null };
        }
        return { statusCode: 500, message: "Internal server error", data: null, error };
    }
};

export const deleteProductById = async (id) => {
    try {
        const deletedProduct = await prisma.product.delete({ where: { id } });
        return { statusCode: 200, message: "Product deleted successfully", data: { deletedProduct }, error: null };
    }
    catch (error) {
        if (error.code === "P2025") {
            return { statusCode: 404, message: "Product not found", data: null, error: null };
        }
        if (error.code === "P2003") {
            return { statusCode: 409, message: "Cannot delete product because it has existing purchases", data: null, error: null };
        }
        return { statusCode: 500, message: "Internal server error", data: null, error };
    }
};
