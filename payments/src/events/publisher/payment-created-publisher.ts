import { PaymentCreatedEvent, Subjects } from "@ticketing156/common";
import { Publisher } from "@ticketing156/common";

export class PaymentCreatedPublisher extends Publisher<PaymentCreatedEvent> {
    subject: Subjects.PaymentCreated = Subjects.PaymentCreated;
}