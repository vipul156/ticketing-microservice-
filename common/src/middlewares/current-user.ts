import express from "express";
import jwt from "jsonwebtoken";

interface UserPayload {
    id: string;
    email: string;
}

declare global {
    namespace Express {
        interface Request {
            session?: {
                [key: string]: any;
            } | null;
            currentUser?: UserPayload;
        }
    }
}

export const currentUser = (
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
) => {
    if (!req.session?.jwt) {
        return next();
    }

    try {
        const payload = jwt.verify(req.session.jwt, process.env.JWT_KEY!) as UserPayload;
        req.currentUser = payload;
    } catch (error) {
        // Ignore JWT verification errors
    }

    next();
};