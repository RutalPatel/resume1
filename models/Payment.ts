import mongoose from "mongoose";

const PaymentSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  email: { type: String, required: true },

  // UPI fields (FREE method)
  upiTransactionId: { type: String },
  upiScreenshotUrl: { type: String },
  upiVerified: { type: Boolean, default: false },
  upiVerifiedBy: { type: String },
  upiVerifiedAt: { type: Date },

  // PhonePe fields
  phonepeTransactionId: { type: String },
  phonepeOrderId: { type: String },

  // Cashfree fields  
  cashfreeOrderId: { type: String },
  cashfreePaymentId: { type: String },

  // Common fields
  amount: { type: Number, default: 20 }, // Rs20
  currency: { type: String, default: "INR" },
  paymentMethod: { type: String, enum: ["upi", "phonepe", "cashfree"], required: true },
  status: { type: String, enum: ["pending", "paid", "failed", "verified"], default: "pending" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Payment || mongoose.model("Payment", PaymentSchema);