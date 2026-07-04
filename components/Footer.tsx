"use client";

import { FileText, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary-500" />
          <span className="font-bold">ResumePro</span>
        </div>
        <p className="text-white/40 text-sm flex items-center gap-1">
          Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for job seekers
        </p>
        <p className="text-white/40 text-sm">&copy; 2024 ResumePro. All rights reserved.</p>
      </div>
    </footer>
  );
}