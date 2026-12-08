import { createPurchaseService } from "./purchase.service.js";

export const createPurchase = async (req, res) => {
    const { productId, quantity } = req.body || {};

    const parsedProductId = Number(productId);
    if (!Number.isInteger(parsedProductId) || parsedProductId <= 0) {
        return res.status(400).json({ message: "Please provide a valid productId" });
    }

    const parsedQuantity = Number(quantity);
    if (!Number.isInteger(parsedQuantity) || parsedQuantity <= 0) {
        return res.status(400).json({ message: "Please provide a valid integer quantity" });
    }

    const userId = req.user.userId;
    const result = await createPurchaseService({
        productId: parsedProductId,
        quantity: parsedQuantity,
        userId,
    });

    return res.status(result.statusCode).json({
        message: result.message,
        data: result.data,
    });
};
