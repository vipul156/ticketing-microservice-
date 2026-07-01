import { Subjects, OrderCreatedEvent, Publisher } from "@ticketing156/common";

export class OrderCreatedPublisher extends Publisher<OrderCreatedEvent> {
  subject: Subjects.OrderCreated = Subjects.OrderCreated;
}
