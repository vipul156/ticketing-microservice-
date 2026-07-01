import express from "express";
import { NotAuthorizedError } from "../errors/not-authorized.js";

export const requireAuth = (
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
) => {
    if (!req.session?.jwt) {
        throw new NotAuthorizedError();
    }

    next();
};