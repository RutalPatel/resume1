"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Lock, Loader2, AlertCircle, CheckCircle } from "lucide-react";
import { ResumeForm } from "@/components/ResumeForm";
import { ResumePreview } from "@/components/ResumePreview";
import { PaymentModal } from "@/components/PaymentModal";

const emptyResume = {
  personal: { fullName: "", email: "", phone: "", location: "", linkedin: "", github: "", website: "", summary: "" },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
};

export default function BuilderPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [resumeData, setResumeData] = useState(emptyResume);
  const [template, setTemplate] = useState(searchParams.get("template") || "modern");
  const [hasPaid, setHasPaid] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentInfo, setPaymentInfo] = useState<any>(null);
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
      return;
    }
    if (status === "authenticated") {
      fetchResumeData();
    }
  }, [status]);

  const fetchResumeData = async () => {
    try {
      const res = await fetch("/api/resume/get");
      const data = await res.json();
      if (data.resumeData) setResumeData(data.resumeData);
      setHasPaid(data.hasPaid);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const saveResume = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/resume/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeData }),
      });
      if (res.ok) {
        setSaveMessage("Saved successfully!");
        setTimeout(() => setSaveMessage(""), 3000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const initiatePayment = async () => {
    try {
      const res = await fetch("/api/payment/create-order", { method: "POST" });
      const data = await res.json();
      if (data.mode === "upi") {
        setPaymentInfo(data);
        setShowPayment(true);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handlePaymentComplete = () => {
    setShowPayment(false);
    setHasPaid(true);
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
      </div>
    );
  }

  if (!hasPaid) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card max-w-md w-full text-center p-8"
        >
          <div className="w-16 h-16 bg-primary-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-primary-400" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Unlock Resume Builder</h2>
          <p className="text-white/60 mb-6">Get lifetime access to all templates and unlimited PDF downloads for just Rs20.</p>
          <div className="bg-white/5 rounded-xl p-4 mb-6">
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-4xl font-bold text-white">Rs20</span>
              <span className="text-white/40 line-through">Rs199</span>
            </div>
            <p className="text-green-400 text-sm mt-1">One-time payment. Lifetime access.</p>
          </div>
          <button onClick={initiatePayment} className="btn-primary w-full">Pay Rs20 & Unlock</button>
          <p className="text-white/40 text-xs mt-4">Secure UPI payment. No hidden fees.</p>
        </motion.div>

        {showPayment && paymentInfo && (
          <PaymentModal
            isOpen={showPayment}
            onClose={() => setShowPayment(false)}
            onPaymentComplete={handlePaymentComplete}
            upiId={paymentInfo.upiId}
            upiQrLink={paymentInfo.upiQrLink}
            amount={paymentInfo.amount}
            paymentId={paymentInfo.paymentId}
          />
        )}
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {saveMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 bg-green-500/10 border border-green-500/20 rounded-xl p-3 flex items-center gap-2 text-green-400"
          >
            <CheckCircle className="w-4 h-4" />
            {saveMessage}
          </motion.div>
        )}

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Resume Builder</h1>
          <div className="flex items-center gap-2">
            <span className="text-sm text-white/60">Template:</span>
            <select
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-primary-500"
            >
              <option value="modern">Modern</option>
              <option value="classic">Classic</option>
              <option value="minimal">Minimal</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card">
            <ResumeForm data={resumeData} onChange={setResumeData} onSave={saveResume} saving={saving} />
          </div>
          <div className="card">
            <ResumePreview data={resumeData} template={template} />
          </div>
        </div>
      </div>
    </div>
  );
}