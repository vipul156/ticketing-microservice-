import { Subjects, ExpirationCompleteEvent, Publisher } from "@ticketing156/common";

export class ExpirationCompletePublisher extends Publisher<ExpirationCompleteEvent> {
  subject: Subjects.ExpirationComplete = Subjects.ExpirationComplete;
}