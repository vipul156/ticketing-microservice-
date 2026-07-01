import { Subjects, TicketCreatedEvent, Publisher } from "@ticketing156/common";

export class TicketCreatedPublisher extends Publisher<TicketCreatedEvent> {
  subject: Subjects.TicketCreated = Subjects.TicketCreated;
}
