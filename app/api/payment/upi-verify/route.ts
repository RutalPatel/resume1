import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import connectDB from "@/lib/mongodb";
import Payment from "@/models/Payment";
import User from "@/models/User";

// Simple admin check - in production, use proper admin middleware
const ADMIN_EMAILS = ["admin@resumepro.com"]; // Add your admin email here

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email || !ADMIN_EMAILS.includes(session.user.email)) {
      return NextResponse.json({ error: "Unauthorized - Admin only" }, { status: 403 });
    }

    const { paymentId, action } = await req.json(); // action: "approve" | "reject"

    await connectDB();

    const payment = await Payment.findById(paymentId);
    if (!payment) {
      return NextResponse.json({ error: "Payment not found" }, { status: 404 });
    }

    if (action === "approve") {
      payment.status = "verified";
      payment.upiVerified = true;
      payment.upiVerifiedBy = session.user.email;
      payment.upiVerifiedAt = new Date();
      await payment.save();

      // Activate user
      await User.findOneAndUpdate(
        { email: payment.email },
        { hasPaid: true, paymentId: payment._id.toString(), paymentMethod: "upi" }
      );

      return NextResponse.json({ success: true, message: "Payment approved and user activated" });
    } else {
      payment.status = "failed";
      await payment.save();
      return NextResponse.json({ success: true, message: "Payment rejected" });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// GET all pending UPI payments for admin review
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email || !ADMIN_EMAILS.includes(session.user.email)) {
      return NextResponse.json({ error: "Unauthorized - Admin only" }, { status: 403 });
    }

    await connectDB();
    const pendingPayments = await Payment.find({
      paymentMethod: "upi",
      status: "pending",
      upiTransactionId: { $exists: true, $ne: null },
    }).sort({ createdAt: -1 });

    return NextResponse.json({ payments: pendingPayments });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}