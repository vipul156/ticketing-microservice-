import express from "express";
import { Ticket } from "../models/tickets";
import { NotFoundError } from "@ticketing156/common";

const router = express.Router();

router.get("/api/tickets/:id", async (req: express.Request, res: express.Response) => {
    const { id } = req.params;
    const ticket = await Ticket.findById(id);
    if (!ticket) {
        throw new NotFoundError();
    }
    res.send(ticket);
});

export { router as showTicketRouter };