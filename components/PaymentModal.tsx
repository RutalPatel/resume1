"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, QrCode, Copy, CheckCircle, Clock, Upload, Smartphone } from "lucide-react";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentComplete: () => void;
  upiId: string;
  upiQrLink?: string;
  amount: number;
  paymentId: string;
}

export function PaymentModal({ isOpen, onClose, onPaymentComplete, upiId, upiQrLink, amount, paymentId }: PaymentModalProps) {
  const [step, setStep] = useState<"qr" | "verify" | "success">("qr");
  const [transactionId, setTransactionId] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const upiLink = `upi://pay?pa=${upiId}&pn=ResumePro&am=${amount}&cu=INR&tn=ResumeBuilderPayment`;

  const copyUpiId = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const submitVerification = async () => {
    if (!transactionId.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/payment/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentId, upiTransactionId: transactionId }),
      });
      if (res.ok) {
        setStep("success");
        setTimeout(() => {
          onPaymentComplete();
          onClose();
        }, 2000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-card border border-white/10 rounded-2xl p-6 w-full max-w-md relative"
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-white/40 hover:text-white">
              <X className="w-5 h-5" />
            </button>

            {step === "qr" && (
              <div className="text-center">
                <div className="w-14 h-14 bg-green-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <QrCode className="w-7 h-7 text-green-400" />
                </div>
                <h2 className="text-xl font-bold mb-2">Pay Rs{amount} via UPI</h2>
                <p className="text-white/60 text-sm mb-6">Scan the QR code or use the UPI ID below to pay</p>

                {/* QR Code Display */}
                <div className="bg-white p-4 rounded-xl mb-6 inline-block">
                  {upiQrLink ? (
                    <img src={upiQrLink} alt="UPI QR Code" className="w-48 h-48" />
                  ) : (
                    <div className="w-48 h-48 bg-gray-100 flex items-center justify-center">
                      <QrCode className="w-20 h-20 text-gray-400" />
                    </div>
                  )}
                </div>

                {/* UPI ID */}
                <div className="flex items-center justify-center gap-2 mb-6">
                  <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 flex items-center gap-3">
                    <span className="text-white font-mono">{upiId}</span>
                    <button onClick={copyUpiId} className="text-primary-400 hover:text-primary-300">
                      {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* UPI Apps */}
                <div className="flex items-center justify-center gap-4 mb-6">
                  <a href={upiLink} className="flex flex-col items-center gap-1 text-white/60 hover:text-white transition-colors">
                    <Smartphone className="w-6 h-6" />
                    <span className="text-xs">Any UPI App</span>
                  </a>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3 mb-4">
                  <p className="text-yellow-400 text-xs flex items-start gap-2">
                    <Clock className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    After payment, enter your UPI Transaction ID below for verification.
                  </p>
                </div>

                <button onClick={() => setStep("verify")} className="btn-primary w-full">
                  I have paid Rs{amount}
                </button>
              </div>
            )}

            {step === "verify" && (
              <div className="text-center">
                <div className="w-14 h-14 bg-primary-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Upload className="w-7 h-7 text-primary-400" />
                </div>
                <h2 className="text-xl font-bold mb-2">Verify Payment</h2>
                <p className="text-white/60 text-sm mb-6">Enter your UPI Transaction ID to verify payment</p>

                <input
                  type="text"
                  placeholder="UPI Transaction ID / UTR Number"
                  className="input-field mb-4"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                />

                <div className="bg-white/5 rounded-lg p-3 mb-4 text-left">
                  <p className="text-xs text-white/50 mb-1">Where to find Transaction ID?</p>
                  <ul className="text-xs text-white/40 space-y-1 list-disc list-inside">
                    <li>GPay: Check payment details in app</li>
                    <li>PhonePe: Transaction history {'->'} Details</li>
                    <li>Paytm: Passbook {'->'} Transaction</li>
                  </ul>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep("qr")} className="btn-secondary flex-1">Back</button>
                  <button
                    onClick={submitVerification}
                    disabled={!transactionId.trim() || submitting}
                    className="btn-primary flex-1 disabled:opacity-50"
                  >
                    {submitting ? "Submitting..." : "Submit for Verification"}
                  </button>
                </div>
              </div>
            )}

            {step === "success" && (
              <div className="text-center py-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </motion.div>
                <h2 className="text-xl font-bold mb-2">Payment Submitted!</h2>
                <p className="text-white/60 text-sm">Your payment is under verification. You will be activated shortly.</p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}