const mongoose = require("mongoose");

const billSchema = new mongoose.Schema({
  receiptNumber: String,
  branchName: String,
  studentName: String,
  class: String,
  session: String,
  month: String,
  feeType: String,
  totalAmount: Number,
  paidAmount: Number,
  depositedBy: String,
  paymentMode: String,
  signedBy: String,
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Bill", billSchema);