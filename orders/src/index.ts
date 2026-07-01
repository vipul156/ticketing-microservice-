import express from "express";
import cookieSession from "cookie-session";
import { currentUser, errorHandler, NotFoundError } from "@ticketing156/common";
import { natsWrapper } from "./nats-wrapper";
import connectDB from "./config/db";
import { deleteOrderRouter } from "./routes/delete";
import { showOrderRouter } from "./routes/show";
import { indexOrderRouter } from "./routes/index";
import { createOrderRouter } from "./routes/new";
import { TicketUpdatedListener } from "./events/listener/ticket-updated-listner";
import { TicketCreatedListener } from "./events/listener/ticket-created-listener";
import { PaymentCreatedListener } from "./events/listener/payment-created-listener";
import { ExpirationCompleteListener } from "./events/listener/expiration-complete-listener";

const app = express();
app.set('trust proxy', true);
app.use(express.json());
app.use(cookieSession({
    signed: false,
    secure: false
}));

app.use(currentUser)
app.use(errorHandler);
app.use(deleteOrderRouter);
app.use(showOrderRouter);
app.use(indexOrderRouter);
app.use(createOrderRouter);

try {
    await natsWrapper.connect(process.env.NATS_CLUSTER_ID!, process.env.NATS_CLIENT_ID!, process.env.NATS_URL!);
    natsWrapper.client.on('close', () => {
        console.log('NATS connection closed!')
        process.exit()
    })

    process.on('SIGINT', () => natsWrapper.client.close())
    process.on('SIGTERM', () => natsWrapper.client.close())

    new TicketUpdatedListener(natsWrapper.client).listen();
    new TicketCreatedListener(natsWrapper.client).listen();
    new PaymentCreatedListener(natsWrapper.client).listen();
    new ExpirationCompleteListener(natsWrapper.client).listen();

    await connectDB();
} catch (error) {
    console.error('Error connecting to NATS or MongoDB', error);
    process.exit(1);
}

app.listen(3000, () => {
    console.log("Tickets service listening on port 3000");
});