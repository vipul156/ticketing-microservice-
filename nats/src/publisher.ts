import nats from 'node-nats-streaming';
import { TicketCreatedPublisher } from './events/ticket-created-publisher.js';

console.clear();

const stan = nats.connect('ticketing', 'abc', {
    url: 'http://localhost:4222'
});

stan.on('connect', async () => {
    console.log('Publisher connected to NATS');

    const data = {
        id: '123',
        title: 'Test Ticket',
        price: 10
    };

    const publisher = new TicketCreatedPublisher(stan);

    try{
        await publisher.publish(data);
        console.log('Ticket created');
    } catch (err) {
        console.log(err);
    }
});