import express from "express";
import { NotAuthorizedError, NotFoundError, requireAuth } from "@ticketing156/common";
import { natsWrapper } from "../nats-wrapper";
import { Order, OrderStatus } from "../models/order";
import { OrderCancelledPublisher } from "../events/publisher/order-cancelled-publisher";

const router = express.Router();

router.delete("/api/orders/:id",
    requireAuth,
    async (req: express.Request, res: express.Response) => {
        const order = await Order.findById(req.params.id).populate('ticket');
        if (!order) {
            throw new NotFoundError();
        }
        if (order.userId !== req.currentUser!.id) {
            throw new NotAuthorizedError();
        }
        order.status = OrderStatus.Cancelled;
        await order.save();

        new OrderCancelledPublisher(natsWrapper.client).publish({
            id: order.id,
            version: order.version,
            ticket: {
                id: order.ticket.id
            }
        });
        
        res.status(204).send({});
    });

export { router as deleteOrderRouter };