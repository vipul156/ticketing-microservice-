import express from "express";
import cookieSession from "cookie-session";
import { currentUser, errorHandler, NotFoundError } from "@ticketing156/common";
import { createChargeRouter } from "./routes/new";
import { showPaymentRouter } from "./routes/show";
import { indexPaymentRouter } from "./routes/index";
import { natsWrapper } from "./nats-wrapper";
import connectDB from "./config/db";
import { OrderCreatedListener } from "./events/listener/order-created-listener";
import { OrderCancelledListener } from "./events/listener/order-cancelled-listner";

const app = express();
app.set('trust proxy', true);
app.use(express.json());
app.use(cookieSession({
    signed: false,
    secure: false
}));

app.use(currentUser)
app.use(createChargeRouter);
app.use(errorHandler);
app.use(showPaymentRouter);
app.use(indexPaymentRouter);


try {
    await natsWrapper.connect(process.env.NATS_CLUSTER_ID!, process.env.NATS_CLIENT_ID!, process.env.NATS_URL!);
    natsWrapper.client.on('close', () => {
        console.log('NATS connection closed!')
        process.exit()
    })

    process.on('SIGINT', () => natsWrapper.client.close())
    process.on('SIGTERM', () => natsWrapper.client.close())

    // Listen for order created events
    new OrderCreatedListener(natsWrapper.client).listen();
    // Listen for order cancelled events
    new OrderCancelledListener(natsWrapper.client).listen();

    await connectDB();
    
} catch (error) {
    console.error('Error connecting to NATS or MongoDB', error);
    process.exit(1);
}

app.listen(3000, () => {
    console.log("Tickets service listening on port 3000");
});