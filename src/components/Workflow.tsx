"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export function Workflow() {
  const steps = [
    { num: "01", title: "Describe your idea" },
    { num: "02", title: "Define the product" },
    { num: "03", title: "Generate execution plan" },
    { num: "04", title: "Build" },
    { num: "05", title: "Track progress" },
    { num: "06", title: "Ship" },
  ];

  return (
    <section className="relative py-24 bg-[#0B1020] text-white overflow-hidden" id="workflow">
      <div className="absolute inset-0 bg-grid opacity-30"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">The LaunchFlow Methodology</h2>
          <p className="text-lg text-slate-400">A structured path from abstraction to reality.</p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 -ml-px top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-indigo-500/30 to-transparent hidden md:block"></div>
          
          <div className="space-y-4 md:space-y-0">
            {steps.map((step, index) => (
              <div key={index} className="relative flex flex-col md:flex-row items-center justify-center group">
                
                {/* Desktop Line Connector */}
                {index !== 0 && (
                  <div className="hidden md:flex absolute top-0 -mt-8 left-1/2 -ml-3 z-10 w-6 h-6 bg-[#0B1020] items-center justify-center text-indigo-500/50">
                    <ArrowDown className="w-4 h-4" />
                  </div>
                )}

                {/* Mobile Line Connector */}
                {index !== 0 && (
                  <div className="md:hidden w-px h-8 bg-indigo-500/30 mx-auto"></div>
                )}

                <div className={`w-full md:w-1/2 flex ${index % 2 === 0 ? 'md:justify-end md:pr-12' : 'md:justify-start md:pl-12 md:order-last'}`}>
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: index * 0.1 }}
                    className="w-full sm:w-auto p-6 rounded-2xl bg-[#070A12] border border-white/5 hover:border-indigo-500/50 transition-colors flex items-center gap-4 shadow-sm hover:shadow-[0_0_20px_rgba(99,102,241,0.15)]"
                  >
                    <span className="text-2xl font-mono font-bold text-slate-700 group-hover:text-indigo-400 transition-colors">{step.num}</span>
                    <span className="text-lg font-medium text-slate-200 group-hover:text-white transition-colors">{step.title}</span>
                  </motion.div>
                </div>
                
                {/* Center dot for desktop */}
                <div className="hidden md:block absolute left-1/2 -ml-2 top-1/2 -mt-2 w-4 h-4 rounded-full bg-[#070A12] border-2 border-white/10 group-hover:border-indigo-500 group-hover:shadow-[0_0_10px_rgba(99,102,241,0.8)] transition-all z-10"></div>
                
                <div className={`hidden md:block w-1/2 ${index % 2 === 0 ? 'order-last' : ''}`}></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
