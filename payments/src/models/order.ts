import { OrderStatus } from "@ticketing156/common";
import { Document, Model, Schema, model } from "mongoose";
import { updateIfCurrentPlugin } from "mongoose-update-if-current";

export {OrderStatus}

interface IOrder {
    id: string;
    userId: string;
    version: number;
    price: number;
    status: OrderStatus;
}

interface OrderDoc extends Document {
    id: string;
    userId: string;
    version: number;
    price: number;
    status: OrderStatus;
}

interface OrderModel extends Model<OrderDoc> {
    build(attrs: IOrder): OrderDoc;
}

const orderSchema = new Schema({
    userId: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        required: true,
        enum: Object.values(OrderStatus),
        default: OrderStatus.Created
    },
   
},
{
    toJSON: {
        transform(doc, ret: any) {
            ret.id = ret._id;
            delete ret._id;
        }
    }
});

orderSchema.set('versionKey','version');
orderSchema.plugin(updateIfCurrentPlugin)

orderSchema.statics.build = (attrs: IOrder) => {
    return new Order({
        _id: attrs.id,
        userId: attrs.userId,
        price: attrs.price,
        status: attrs.status
    });
};

const Order = model<OrderDoc, OrderModel>('Order', orderSchema);

export { Order };