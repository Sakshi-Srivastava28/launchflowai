"use client";

import { Lightbulb, ListTodo, Map, Rocket } from "lucide-react";

export function ValueStrip() {
  const values = [
    { label: "Idea → Requirements", icon: Lightbulb },
    { label: "Requirements → Tasks", icon: ListTodo },
    { label: "Tasks → Roadmap", icon: Map },
    { label: "Roadmap → Launch", icon: Rocket },
  ];

  return (
    <section className="relative py-16">
      {/* Subtle top/bottom dividers */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest">
            Built for teams that want to move from idea to execution faster.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {values.map((v, i) => (
            <div key={i} className="flex flex-col items-center justify-center p-6 bg-[#0B1020] rounded-2xl border border-white/5 transition-all hover:bg-white/5 hover:border-white/10 shadow-[0_0_15px_rgba(0,0,0,0.2)]">
              <v.icon className="w-8 h-8 text-indigo-400 mb-4 drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]" strokeWidth={1.5} />
              <span className="text-sm font-medium text-slate-300">{v.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
