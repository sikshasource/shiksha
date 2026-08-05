import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  // your fields
}, { timestamps: true });

const Order = mongoose.model("Order", orderSchema);

export default Order;