import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import connectDB from "@/lib/mongodb";
import Payment from "@/models/Payment";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const paymentMode = process.env.PAYMENT_MODE || "upi";

    if (paymentMode === "upi") {
      // UPI Mode: Create a pending payment record, user pays via QR
      const payment = await Payment.create({
        userId: (session.user as any).id,
        email: session.user.email,
        paymentMethod: "upi",
        amount: 20,
        status: "pending",
      });

      return NextResponse.json({
        mode: "upi",
        upiId: process.env.UPI_ID,
        upiQrLink: process.env.UPI_QR_LINK,
        amount: 20,
        paymentId: payment._id.toString(),
        upiLink: `upi://pay?pa=${process.env.UPI_ID}&pn=ResumePro&am=20&cu=INR&tn=ResumeBuilderPayment`,
      });
    }

    // For PhonePe/Cashfree modes, you would integrate their APIs here
    return NextResponse.json({ error: "Payment mode not configured" }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}