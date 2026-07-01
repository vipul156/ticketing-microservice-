import express from "express";
import { NotFoundError, NotAuthorizedError, requireAuth } from "@ticketing156/common";
import { Order } from "../models/order";

const router = express.Router();

router.get("/api/orders/:id", requireAuth, async (req: express.Request, res: express.Response) => {
    const { id } = req.params;
    
    const order = await Order.findById(id).populate('ticket');
    
    if (!order) {
        throw new NotFoundError();
    }
    
    if (order.userId !== req.currentUser!.id) {
        throw new NotAuthorizedError();
    }
    
    res.send(order);
});

export { router as showOrderRouter };