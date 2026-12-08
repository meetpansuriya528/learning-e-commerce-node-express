import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../../prisma.js';

export const registerUser = async ({ email, password, role = 'user' }) => {
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                role,
            },
            select: {
                id: true,
                email: true,
                role: true,
            },
        });

        return { statusCode: 201, message: "User registered successfully", data: { user }, error: null };
    }
    catch (error) {
        if (error.code === "P2002") {
            return { statusCode: 409, message: "User already exists with requested email", data: null, error: null };
        }
        return { statusCode: 500, message: "Internal server error", data: null, error };
    }
};

export const verifyUserExistance = async (id) => {
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
        return { statusCode: 404, message: "User with requested id does not exist.", data: null, error: null };
    }
    return { statusCode: 200, message: "User found", data: { user }, error: null };
}

export const loginUser = async ({ email, password }) => {
    try {
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return { statusCode: 404, message: "User with requested email does not exist.", data: null, error: null };
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return { statusCode: 401, message: "Invalid credentials.", data: null, error: null };
        }

        const token = jwt.sign(
            { userId: user.id, userEmail: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        return { statusCode: 200, message: "Login successful", data: { token }, error: null };
    }
    catch (error) {
        return { statusCode: 500, message: "Internal server error", data: null, error };
    }
};
