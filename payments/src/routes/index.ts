import express, { Request, Response } from 'express';
import { Payment } from "../models/payment";
import { requireAuth } from "@ticketing156/common";

const router = express.Router();

router.get('/api/payments', requireAuth, async (req: Request, res: Response) => {
  const payments = await Payment.find({
    userId: req.currentUser!.id
  });

  res.send(payments);
});

export { router as indexPaymentRouter };
