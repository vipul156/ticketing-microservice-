import { type Request, type Response, type NextFunction } from "express";
import { CustomError } from "../errors/custom-error.js";

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err);

    if (err instanceof CustomError) {
        return res.status(err.statusCode).send({ errors: err.serializeErrors() });
    }

    res.status(500).send({ errors: [{ message: err.message }] });
};
