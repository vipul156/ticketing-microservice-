import express from "express";
import { Payment } from "../models/payment";
import { NotAuthorizedError, NotFoundError } from "@ticketing156/common";
import { requireAuth } from "@ticketing156/common";

const router = express.Router();

router.get("/api/payments/:id", requireAuth, async (req: express.Request, res: express.Response) => {
    const { id } = req.params;
    const payment = await Payment.findById(id);
    if (!payment) {
        throw new NotFoundError();
    }
    res.send(payment);
});

export { router as showPaymentRouter };