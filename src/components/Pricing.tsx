"use client";

import { Check, Zap } from "lucide-react";
import { openAuthModal } from "./AuthModal";

export function Pricing() {
  return (
    <section className="relative py-24 bg-[#070A12]" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Simple, honest pricing.</h2>
          <p className="text-lg text-slate-400">Start for free. Upgrade when your team needs more power.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Tier */}
          <div className="p-8 rounded-3xl bg-[#0B1020] border border-white/5 shadow-sm flex flex-col h-full hover:border-white/10 transition-colors">
            <h3 className="text-2xl font-bold text-white mb-2">Starter</h3>
            <p className="text-slate-400 mb-6 text-sm">Perfect for individuals and small ideas.</p>
            <div className="mb-8">
              <span className="text-4xl font-extrabold text-white">$0</span>
              <span className="text-slate-500">/month</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {['Up to 3 active projects', 'Basic AI requirements generation', 'Standard task breakdown', 'Community support'].map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-indigo-400 shrink-0" />
                  <span className="text-slate-300 text-sm">{feature}</span>
                </li>
              ))}
            </ul>
            <button onClick={openAuthModal} className="w-full py-3 px-4 bg-[#111827] hover:bg-[#151D2E] text-slate-200 border border-white/5 hover:border-white/10 font-medium rounded-xl transition-all shadow-inner">
              Get Started Free
            </button>
          </div>

          {/* Pro Tier */}
          <div className="p-8 rounded-3xl bg-[#111827] border border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.1)] flex flex-col h-full relative overflow-hidden group hover:border-indigo-500/50 transition-colors">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-indigo-500/20 transition-colors"></div>
            
            <div className="absolute top-0 right-0 p-4">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wide">
                <Zap className="w-3 h-3 fill-indigo-400 text-indigo-400" /> Most Popular
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 relative z-10">Pro</h3>
            <p className="text-slate-400 mb-6 text-sm relative z-10">For growing teams shipping consistently.</p>
            <div className="mb-8 relative z-10">
              <span className="text-4xl font-extrabold text-white">$49</span>
              <span className="text-slate-400">/month per user</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1 relative z-10">
              {['Unlimited projects', 'Advanced AI generations & context', 'Custom roadmap exports', 'Jira/Linear integration', 'Priority support'].map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-indigo-400 shrink-0" />
                  <span className="text-slate-300 text-sm">{feature}</span>
                </li>
              ))}
            </ul>
            <button onClick={openAuthModal} className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition-all shadow-[0_0_15px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.5)] border border-indigo-500/50 relative z-10">
              Upgrade to Pro
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
