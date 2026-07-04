"use client";

import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import Link from "next/link";

const features = [
  "Unlimited resume downloads",
  "5+ professional templates",
  "ATS-friendly formatting",
  "PDF export",
  "Auto-save progress",
  "Lifetime access",
  "No watermarks",
  "Priority support",
];

export function Pricing() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-white/60">One-time payment. No subscriptions. No hidden fees.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl blur opacity-30" />
          <div className="relative card bg-dark p-8 md:p-12 rounded-3xl border border-white/20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-medium text-yellow-400">Most Popular</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">Lifetime Access</h3>
                <p className="text-white/60 mb-6">Everything you need to build professional resumes forever.</p>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-5xl font-bold text-white">Rs20</span>
                  <span className="text-white/40 line-through text-xl">Rs199</span>
                  <span className="text-green-400 text-sm font-medium">90% OFF</span>
                </div>
                <Link href="/builder" className="btn-primary inline-flex items-center gap-2">
                  Get Started Now
                </Link>
              </div>

              <div className="flex-1 w-full">
                <ul className="space-y-3">
                  {features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-green-400" />
                      </div>
                      <span className="text-white/80 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}