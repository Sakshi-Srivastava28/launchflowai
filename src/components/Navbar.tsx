"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X, ArrowRight, Settings, LogOut, LayoutDashboard, ChevronDown } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { openAuthModal } from "./AuthModal";
import { signOut } from "next-auth/react";
import type { Session } from "next-auth";

export function Navbar({ session }: { session: Session | null }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#070A12]/80 backdrop-blur-xl border-b border-white/5 py-3 shadow-sm"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shadow-md transition-transform group-hover:scale-105 group-hover:bg-indigo-500/20">
                <div className="w-3 h-3 bg-indigo-400 rounded-sm shadow-[0_0_10px_rgba(129,140,248,0.5)]" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white group-hover:text-indigo-300 transition-colors">
                LaunchFlow
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#demo" onClick={(e) => handleNavClick(e, 'demo')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Product</a>
            <a href="#workflow" onClick={(e) => handleNavClick(e, 'workflow')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Workflow</a>
            <a href="#features" onClick={(e) => handleNavClick(e, 'features')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Features</a>
            <a href="#pricing" onClick={(e) => handleNavClick(e, 'pricing')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Pricing</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {session?.user ? (
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 p-1 pl-1 pr-2 rounded-full border border-white/10 hover:border-white/20 hover:bg-white/5 transition-colors bg-[#0B1020] shadow-sm"
                >
                  {session.user.image ? (
                    <img src={session.user.image} alt={session.user.name || "User"} className="w-8 h-8 rounded-full" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-sm border border-indigo-500/20">
                      {session.user.name?.[0] || "U"}
                    </div>
                  )}
                  <span className="text-sm font-medium text-slate-200">{session.user.name?.split(" ")[0] || "User"}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                      className="absolute right-0 mt-2 w-56 bg-[#0B1020] rounded-2xl shadow-xl border border-white/10 overflow-hidden origin-top-right backdrop-blur-xl"
                    >
                      <div className="px-4 py-3 border-b border-white/5 bg-white/5">
                        <p className="text-sm font-semibold text-white truncate">{session.user.name}</p>
                        <p className="text-xs text-slate-400 truncate">{session.user.email}</p>
                      </div>
                      <div className="p-2 space-y-1">
                        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors">
                          <LayoutDashboard className="w-4 h-4" /> Dashboard
                        </button>
                        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors">
                          <Settings className="w-4 h-4" /> Settings
                        </button>
                      </div>
                      <div className="p-2 border-t border-white/5">
                        <button 
                          onClick={() => signOut()}
                          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-xl transition-colors"
                        >
                          <LogOut className="w-4 h-4" /> Log out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <button onClick={openAuthModal} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                  Log in
                </button>
                <button onClick={openAuthModal} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-full hover:bg-indigo-500 transition-all shadow-[0_0_15px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.5)] hover:-translate-y-0.5 border border-indigo-500/50">
                  Get Started <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          <button
            className="md:hidden p-2 text-slate-300 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-[#070A12]/95 backdrop-blur-xl border-b border-white/10 shadow-xl md:hidden overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4 flex flex-col">
              <a href="#demo" onClick={(e) => handleNavClick(e, 'demo')} className="text-base font-medium text-white block">Product</a>
              <a href="#workflow" onClick={(e) => handleNavClick(e, 'workflow')} className="text-base font-medium text-white block">Workflow</a>
              <a href="#features" onClick={(e) => handleNavClick(e, 'features')} className="text-base font-medium text-white block">Features</a>
              <a href="#pricing" onClick={(e) => handleNavClick(e, 'pricing')} className="text-base font-medium text-white block">Pricing</a>
              <hr className="border-white/10 my-4" />
              {session?.user ? (
                <>
                  <div className="flex items-center gap-3 mb-4">
                    {session.user.image ? (
                      <img src={session.user.image} alt="User" className="w-10 h-10 rounded-full" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold border border-indigo-500/20">
                        {session.user.name?.[0] || "U"}
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-semibold text-white">{session.user.name}</p>
                      <p className="text-xs text-slate-400">{session.user.email}</p>
                    </div>
                  </div>
                  <button onClick={() => { setMobileMenuOpen(false); signOut(); }} className="flex items-center gap-2 text-base font-medium text-red-400 hover:text-red-300 block text-left">
                    <LogOut className="w-4 h-4" /> Log out
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => { setMobileMenuOpen(false); openAuthModal(); }} className="text-base font-medium text-white block text-left">Log in</button>
                  <button onClick={() => { setMobileMenuOpen(false); openAuthModal(); }} className="inline-flex items-center justify-center gap-2 px-4 py-3 text-base font-medium text-white bg-indigo-600 rounded-lg w-full shadow-lg border border-indigo-500/50">
                    Get Started
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
