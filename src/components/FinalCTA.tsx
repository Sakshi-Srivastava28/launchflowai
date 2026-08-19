"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { openAuthModal } from "./AuthModal";

export function FinalCTA() {
  return (
    <section className="py-32 bg-[#070A12] relative overflow-hidden border-t border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          Your next product starts with an idea.
        </h2>
        <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto font-light">
          Turn that idea into a plan your team can actually ship. Join the founders and product managers building faster with LaunchFlow.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={openAuthModal}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-[#0B1020] bg-white rounded-full hover:bg-slate-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] group"
          >
            Start building free <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button 
            onClick={() => document.getElementById('workflow')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-white border border-white/10 bg-[#0B1020] hover:bg-white/5 rounded-full transition-colors backdrop-blur-sm shadow-sm"
          >
            Explore the workflow
          </button>
        </div>
      </div>
    </section>
  );
}
