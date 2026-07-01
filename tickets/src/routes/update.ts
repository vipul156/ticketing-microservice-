import express from "express";
import { Ticket } from "../models/tickets";
import { BadRequestError, NotAuthorizedError, NotFoundError, requireAuth } from "@ticketing156/common";
import { TicketUpdatedPublisher } from "../events/publisher/ticket-updated-publisher";
import { natsWrapper } from "../nats-wrapper";

const router = express.Router();

router.put("/api/tickets/:id",
    requireAuth,
    async (req: express.Request, res: express.Response) => {
        const ticket = await Ticket.findById(req.params.id);
        if (!ticket) {
            throw new NotFoundError();
        }

        if(ticket.orderId) {
            throw new BadRequestError('Cannot edit a reserved ticket');
        }

        if (ticket.userId !== req.currentUser!.id) {
            throw new NotAuthorizedError();
        }
        
        ticket.set({
            title: req.body.title,
            price: req.body.price
        });
        await ticket.save();
        
        new TicketUpdatedPublisher(natsWrapper.client).publish({
            id: ticket.id,
            title: ticket.title,
            price: ticket.price,
            userId: ticket.userId,
            version: ticket.version
        });
        
        res.send(ticket);
    });

export { router as updateTicketRouter };