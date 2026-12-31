const mongoose = require("mongoose")

const transactionSchema = new mongoose.Schema({

  fromAcount: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "account",
    required: [true, "Transaction must be associate with a form account"],
    index: true
  },
  toAccount: {
    type: mongoose.Schema.ObjectId,
    ref: "account",
    required: [true, "Transaction must be associate withe a to Account"],
    index: true
  },
  status: {
    type: String,
    enum: {
      values: ["PENDING", "COMPLETED", "FAILED", "REVERSED"],
      message: "Staus can be either PENDING, COMPLETED,  FAILED or REVERSED"
    },
    default: "PENDING"
  },
  amount: {
    type: Number,
    required: [true, "Amount is required for creating a transaction"],
    min: [0, "Transaction amount cannot be negative"]
  },
  idempotencyKey: {
    type: String,
    required: [true, "Idempotency key is required"],
    unique: true,
    index: true
  }
}, {
  timestamps: true
})

const transactionModel = mongoose.model("transaction", transactionSchema)
module.exports = transactionModel