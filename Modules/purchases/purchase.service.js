import prisma from '../../prisma.js';
import { getProductById } from '../product/product.service.js'

export const createPurchaseService = async (purchaseData) => {
    try {

        const { productId, quantity } = purchaseData;

        const productResult = await getProductById(Number(productId));
        if (productResult.statusCode !== 200 || !productResult.data?.productDetails) {
            return { statusCode: 404, message: "Product not found", data: null, error: null };
        }

        const singleProductPrice = productResult.data.productDetails.price;
        const parsedQuantity = Number(quantity);
        if (!Number.isInteger(parsedQuantity) || parsedQuantity <= 0) {
            return { statusCode: 400, message: "Please provide a valid integer quantity", data: null, error: null };
        }

        const totalPrice = singleProductPrice * parsedQuantity;

        const purchaseDetails = await prisma.purchase.create({
            data: {
                userId: purchaseData.userId,
                productId: Number(productId),
                quantity: parsedQuantity,
                totalPrice: totalPrice
            }
        });
        return { statusCode: 201, message: "Purchase registered successfully", data: { purchaseDetails }, error: null };
    }
    catch (error) {
        return { statusCode: 500, message: "Internal server error", data: null, error };
    }
}