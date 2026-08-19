"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, CheckCircle2, Clock, GitPullRequest } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-[#070A12] bg-grid animate-slow-pan" id="product">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen opacity-50"></div>
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen opacity-40"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen opacity-40"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold tracking-widest uppercase mb-8 shadow-[0_0_15px_rgba(99,102,241,0.1)] backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]"></span>
          AI Product Development Workspace
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 mx-auto max-w-4xl"
        >
          Turn ideas into <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">shipped products.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
        >
          LaunchFlow AI transforms product ideas into clear requirements, actionable tasks, and execution roadmaps — so your team can spend less time planning and more time building.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-24"
        >
          <button 
            onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })} 
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold text-[#0B1020] bg-white rounded-full hover:bg-slate-100 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300 transform hover:-translate-y-0.5 group"
          >
            Start building free <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button 
            onClick={() => document.getElementById('workflow')?.scrollIntoView({ behavior: 'smooth' })} 
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium text-white bg-[#0B1020] border border-white/10 rounded-full hover:bg-white/5 hover:border-white/20 transition-all shadow-sm"
          >
            <Play className="w-4 h-4 text-slate-400" fill="currentColor" /> See how it works
          </button>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="relative mx-auto max-w-5xl rounded-2xl border border-white/10 bg-[#0B1020] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5),_0_0_40px_rgba(99,102,241,0.1)] overflow-hidden text-left"
        >
          <div className="flex items-center gap-2 px-4 py-3 bg-[#070A12] border-b border-white/5">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
            </div>
            <div className="mx-auto px-4 py-1 bg-[#111827] rounded-md border border-white/10 text-xs text-slate-400 font-mono shadow-inner flex items-center gap-2">
              launchflow.app/p/student-placement
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row h-[500px]">
            {/* Sidebar */}
            <div className="hidden md:flex flex-col w-64 border-r border-white/5 p-4 bg-[#070A12]/50">
              <div className="flex items-center gap-2 mb-8 px-2">
                <div className="w-6 h-6 rounded bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-xs">P</div>
                <span className="font-semibold text-slate-200 text-sm">Prep Platform</span>
              </div>
              <div className="space-y-1">
                <div className="px-2 py-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Workspace</div>
                <div className="px-2 py-2 rounded-md bg-[#111827] border border-white/10 text-sm font-medium text-indigo-400 shadow-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Requirements
                </div>
                <div className="px-2 py-2 rounded-md text-sm font-medium text-slate-400 hover:bg-white/5 flex items-center gap-2 transition-colors">
                  <GitPullRequest className="w-4 h-4" /> Tasks
                </div>
                <div className="px-2 py-2 rounded-md text-sm font-medium text-slate-400 hover:bg-white/5 flex items-center gap-2 transition-colors">
                  <Clock className="w-4 h-4" /> Roadmap
                </div>
              </div>
              <div className="mt-auto">
                <div className="p-3 bg-[#111827] rounded-xl border border-white/5 shadow-sm">
                  <div className="text-xs font-medium text-slate-400 mb-2">Overall Progress</div>
                  <div className="w-full bg-[#070A12] rounded-full h-2 mb-1 border border-white/5">
                    <div className="bg-emerald-500 h-1.5 rounded-full mt-[1px] ml-[1px]" style={{ width: '45%' }}></div>
                  </div>
                  <div className="text-xs text-right font-medium text-slate-400">45%</div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-6 lg:p-8 overflow-y-auto bg-[#0B1020]">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">Student Placement Prep</h2>
                  <p className="text-sm text-slate-400">AI-generated product requirements and task breakdown.</p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_5px_rgba(52,211,153,0.8)]"></span> In Progress
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">Core Requirements</h3>
                  
                  {[
                    { title: "Candidate Dashboard", status: "Done", type: "Frontend" },
                    { title: "Mock Interview Engine", status: "In Progress", type: "AI/Backend" },
                    { title: "Progress Analytics", status: "Todo", type: "Fullstack" }
                  ].map((req, i) => (
                    <div key={i} className="p-4 rounded-xl border border-white/5 bg-[#111827] hover:border-white/10 transition-colors shadow-sm flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${req.status === 'Done' ? 'bg-emerald-500/10 text-emerald-400' : req.status === 'In Progress' ? 'bg-amber-500/10 text-amber-400' : 'bg-slate-800 text-slate-500'}`}>
                          {req.status === 'Done' ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                        </div>
                        <div>
                          <div className="font-medium text-slate-200 text-sm">{req.title}</div>
                          <div className="text-xs text-slate-500">{req.type}</div>
                        </div>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${req.status === 'Done' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : req.status === 'In Progress' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-slate-800 text-slate-400 border border-slate-700'}`}>
                        {req.status}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">Next Tasks</h3>
                  <div className="p-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5 space-y-3">
                    <div className="text-xs font-medium text-indigo-400">High Priority</div>
                    <div className="text-sm font-medium text-slate-200">Implement WebRTC for mock interviews</div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <div className="w-5 h-5 rounded-full bg-[#151D2E] border border-white/10 flex items-center justify-center">🤖</div>
                      Assigned to AI Agent
                    </div>
                  </div>
                  <div className="p-4 rounded-xl border border-white/5 bg-[#111827] space-y-3">
                    <div className="text-xs font-medium text-slate-500">Medium Priority</div>
                    <div className="text-sm font-medium text-slate-300">Design results data schema</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
