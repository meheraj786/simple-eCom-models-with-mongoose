import mongoose from "mongoose";

const orderIdSchema= new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },
  quantity: {
    type: Number,
    required: true
  }
})

const orderSchema= new mongoose.Schema({
  orderPrice: {
    type: Number,
    required: true
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  orderItems:{
    type: [orderIdSchema]
  },
  address: {
    type: String,
    required:true
  },
  status:{
    type: String,
    enum: ["PENDING", "CANCELED", "DELIVERED"],
    default: "PENDING"
  }
},{timestamps: true})

const Order= mongoose.model("Order", orderSchema)