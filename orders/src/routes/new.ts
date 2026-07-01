import { BadRequestError, OrderStatus, requireAuth, validateRequest } from "@ticketing156/common";
import express from "express";
import { body } from "express-validator";
import { natsWrapper } from "../nats-wrapper";
import { Ticket } from "../models/ticket";
import { NotFoundError } from "@ticketing156/common";
import { Order } from "../models/order";
import { OrderCreatedPublisher } from "../events/publisher/order-created-publisher";

const router = express.Router();

router.post("/api/orders", requireAuth, [
    body("ticketId")
        .not()
        .isEmpty()
        .isMongoId()
        .withMessage("Ticket ID must be a valid MongoDB ID"),
], validateRequest, async (req: express.Request, res: express.Response) => {
    const { ticketId } = req.body;
    const ticket = await Ticket.findById(ticketId);
    if (!ticket) {
        throw new NotFoundError();
    }

    const isReserved = await ticket.isReserved();

    if (isReserved) {
        throw new BadRequestError("Ticket is already reserved");
    }

    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 15*60);

    const order = Order.build({
        userId: req.currentUser!.id,
        status: OrderStatus.Created,
        expiresAt,
        ticket
    });

    new OrderCreatedPublisher(natsWrapper.client).publish({
        id: order.id,
        status: order.status,
        userId: order.userId,
        expiresAt: order.expiresAt.toISOString(),
        version: order.version,
        ticket: {
            id: order.ticket.id,
            price: order.ticket.price,
        }
    });

    res.status(201).send(order)
})

export { router as createOrderRouter };