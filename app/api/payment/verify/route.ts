import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import connectDB from "@/lib/mongodb";
import Payment from "@/models/Payment";
import User from "@/models/User";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { paymentId, upiTransactionId } = await req.json();

    await connectDB();

    // Update payment record with UPI transaction ID
    await Payment.findByIdAndUpdate(paymentId, {
      upiTransactionId,
      status: "pending", // Still pending until admin verifies
    });

    return NextResponse.json({
      success: true,
      message: "Payment submitted for verification. You will be activated shortly.",
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}