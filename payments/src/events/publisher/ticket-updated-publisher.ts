import { Subjects, TicketUpdatedEvent, Publisher } from "@ticketing156/common";

export class TicketUpdatedPublisher extends Publisher<TicketUpdatedEvent> {
  subject: Subjects.TicketUpdated = Subjects.TicketUpdated;
}
