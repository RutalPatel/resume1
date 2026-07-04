"use client";

import { motion } from "framer-motion";
import { Eye, ArrowRight } from "lucide-react";
import Link from "next/link";

const templates = [
  {
    id: "modern",
    name: "Modern",
    description: "Clean and contemporary design with a sidebar layout",
    color: "from-blue-500 to-cyan-500",
    features: ["Sidebar layout", "Skills bar", "Timeline design"],
  },
  {
    id: "classic",
    name: "Classic",
    description: "Traditional professional layout that never goes out of style",
    color: "from-emerald-500 to-teal-500",
    features: ["Two-column", "ATS optimized", "Minimalist"],
  },
  {
    id: "creative",
    name: "Creative",
    description: "Stand out with bold colors and unique sections",
    color: "from-purple-500 to-pink-500",
    features: ["Color accents", "Icon sections", "Modern typography"],
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Less is more with this elegant whitespace-focused design",
    color: "from-orange-500 to-red-500",
    features: ["Whitespace", "Typography focus", "Clean lines"],
  },
  {
    id: "tech",
    name: "Tech",
    description: "Perfect for developers and tech professionals",
    color: "from-indigo-500 to-violet-500",
    features: ["Code styling", "Project focus", "GitHub links"],
  },
];

export default function TemplatesPage() {
  return (
    <div className="pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Choose Your Template</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Pick a template that matches your style. You can switch anytime while building.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template, i) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/builder?template=${template.id}`}>
                <div className="card group cursor-pointer hover:border-white/30 transition-all h-full">
                  <div className={`h-40 rounded-xl bg-gradient-to-br ${template.color} mb-6 flex items-center justify-center group-hover:scale-[1.02] transition-transform`}>
                    <Eye className="w-10 h-10 text-white/80" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{template.name}</h3>
                  <p className="text-white/60 text-sm mb-4">{template.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {template.features.map((f) => (
                      <span key={f} className="text-xs bg-white/5 text-white/70 px-2 py-1 rounded-md border border-white/10">
                        {f}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-primary-400 text-sm font-medium group-hover:gap-3 transition-all">
                    Use Template <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}