"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, FileText, LogOut, User } from "lucide-react";
import Image from "next/image";

export function Navbar() {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">ResumePro</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-white/70 hover:text-white transition-colors text-sm font-medium">Home</Link>
            <Link href="/builder" className="text-white/70 hover:text-white transition-colors text-sm font-medium">Builder</Link>
            <Link href="/templates" className="text-white/70 hover:text-white transition-colors text-sm font-medium">Templates</Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {session ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-white/5 rounded-full pl-1 pr-4 py-1 border border-white/10">
                  {session.user?.image ? (
                    <Image src={session.user.image} alt="avatar" width={32} height={32} className="rounded-full" />
                  ) : (
                    <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <span className="text-sm font-medium text-white/90">{session.user?.name}</span>
                </div>
                <button
                  onClick={() => signOut()}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5 text-white/70" />
                </button>
              </div>
            ) : (
              <button onClick={() => signIn()} className="btn-primary text-sm">Get Started</button>
            )}
          </div>

          <button
            className="md:hidden p-2 hover:bg-white/10 rounded-lg"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden glass border-t border-white/10 px-4 py-4 space-y-3">
          <Link href="/" className="block text-white/70 hover:text-white py-2" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link href="/builder" className="block text-white/70 hover:text-white py-2" onClick={() => setMobileOpen(false)}>Builder</Link>
          <Link href="/templates" className="block text-white/70 hover:text-white py-2" onClick={() => setMobileOpen(false)}>Templates</Link>
          {session ? (
            <button onClick={() => { signOut(); setMobileOpen(false); }} className="block w-full text-left text-red-400 py-2">Sign Out</button>
          ) : (
            <button onClick={() => { signIn(); setMobileOpen(false); }} className="btn-primary w-full text-center">Get Started</button>
          )}
        </div>
      )}
    </nav>
  );
}