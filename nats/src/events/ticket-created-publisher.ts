import { Publisher } from './base-publisher.js';
import { Subjects } from './subjects.js';
import type { TicketCreatedEvent } from './ticket-created-event.js';

export class TicketCreatedPublisher extends Publisher<TicketCreatedEvent> {
    subject: Subjects.TicketCreated = Subjects.TicketCreated;
}