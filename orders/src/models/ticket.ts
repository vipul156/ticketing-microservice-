import { Document, Model, Schema, model } from "mongoose";
import { Order, OrderStatus } from "./order";
import { updateIfCurrentPlugin } from "mongoose-update-if-current";

interface ITicket {
    id: string;
    title: string;
    price: number;
}

export interface TicketDoc extends Document {
    id: string;
    title: string;
    price: number;
    version: number,
    isReserved() : Promise<boolean>;
}

interface TicketModel extends Model<TicketDoc> {
    build(attrs: ITicket): TicketDoc;
    findByEvent(event: {id: string, version: number}): Promise<TicketDoc | null>;
}

const ticketSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
},
{
    toJSON: {
        transform(doc, ret: any) {
            ret.id = ret._id;
            delete ret._id;
            delete ret.__v;
        }
    }
});

ticketSchema.set('versionKey','version');
ticketSchema.plugin(updateIfCurrentPlugin);

ticketSchema.statics.build = (attrs: ITicket) => {
    return new Ticket({
        _id: attrs.id,
        title: attrs.title,
        price: attrs.price
    });
};

ticketSchema.statics.findByEvent = (event: {id : string, version: number}) =>{
    return new Ticket({
        _id: event.id,
        version: event.version
    })
}

ticketSchema.methods.isReserved = async function() {
    // check if there is an order that has this ticket and the order status is not cancelled
    const order = await Order.findOne({
        ticket: this,
        status: { $in: [
            OrderStatus.AwaitingPayment,
            OrderStatus.Created,
            OrderStatus.Cancelled       
        ] }
    });
    return !!order;
};

const Ticket = model<TicketDoc, TicketModel>('Ticket', ticketSchema);

export { Ticket };