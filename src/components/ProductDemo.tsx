"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Target, Code, FileText, CheckCircle, RefreshCcw, LayoutDashboard, BrainCircuit, Users } from "lucide-react";
import { generateProductPlan, ProductPlan } from "@/lib/demo-generator";

export function ProductDemo() {
  const [idea, setIdea] = useState("");
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [loadingText, setLoadingText] = useState("");
  const [plan, setPlan] = useState<ProductPlan | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'requirements' | 'tasks' | 'roadmap'>('overview');
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const examples = [
    "AI-powered fitness app for beginners",
    "Online platform for students to find internships",
    "Food delivery app for college campuses",
    "AI resume analyzer"
  ];

  const handleGenerate = () => {
    if (!idea.trim()) return;
    setStatus('loading');
    
    // Simulate premium loading states
    setLoadingText("Analyzing your idea...");
    setTimeout(() => setLoadingText("Understanding product requirements..."), 800);
    setTimeout(() => setLoadingText("Building feature roadmap..."), 1600);
    setTimeout(() => setLoadingText("Creating development tasks..."), 2400);
    
    setTimeout(() => {
      const generated = generateProductPlan(idea);
      setPlan(generated);
      setStatus('success');
      setActiveTab('overview');
    }, 3200);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleGenerate();
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setIdea("");
    setPlan(null);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  return (
    <section className="relative py-24 bg-[#070A12]" id="demo">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none mix-blend-screen opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Turn any idea into a product plan.</h2>
          <p className="text-lg text-slate-400">Describe your idea and let LaunchFlow turn it into an execution plan.</p>
        </div>

        <div className={`bg-[#0B1020] rounded-3xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden max-w-5xl mx-auto transition-shadow duration-1000 ${status === 'loading' || status === 'success' ? 'shadow-[0_0_40px_rgba(99,102,241,0.15)]' : ''}`}>
          {/* Header */}
          <div className="bg-[#070A12] px-6 py-4 flex items-center justify-between border-b border-white/5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <span className="text-slate-200 font-medium">LaunchFlow Generator</span>
            </div>
            {status === 'success' && (
              <button 
                onClick={handleReset}
                className="text-xs bg-white/5 hover:bg-white/10 text-slate-300 px-3 py-1.5 rounded flex items-center gap-2 transition-colors border border-white/10"
              >
                <RefreshCcw className="w-3 h-3" /> Start with another idea
              </button>
            )}
          </div>

          <div className="p-6 md:p-10 min-h-[500px]">
            <AnimatePresence mode="wait">
              {status === 'idle' && (
                <motion.div 
                  key="idle"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="max-w-2xl mx-auto py-10"
                >
                  <h3 className="text-2xl font-semibold text-white mb-2">What's your next product?</h3>
                  <div className="relative">
                    <textarea 
                      ref={inputRef}
                      value={idea}
                      onChange={(e) => setIdea(e.target.value.slice(0, 300))}
                      onKeyDown={handleKeyDown}
                      placeholder="e.g. Build an AI-powered fitness app for beginners..."
                      className="w-full h-32 p-4 bg-[#111827] border border-white/10 rounded-xl focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 resize-none text-slate-200 placeholder-slate-500 text-lg transition-shadow shadow-inner"
                    />
                    <div className="absolute bottom-4 right-4 text-xs text-slate-500">
                      {idea.length}/300
                    </div>
                  </div>
                  
                  <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      <span className="text-xs font-medium text-slate-500 py-1">Try an idea:</span>
                      {examples.map((ex, i) => (
                        <button 
                          key={i} 
                          onClick={() => setIdea(ex)}
                          className="text-xs bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 border border-transparent hover:border-white/10 px-2.5 py-1 rounded-full transition-colors"
                        >
                          {ex.split(" ")[0]} {ex.split(" ")[1]}...
                        </button>
                      ))}
                    </div>
                    
                    <button 
                      onClick={handleGenerate}
                      disabled={!idea.trim()}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-indigo-600 rounded-xl hover:bg-indigo-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.5)] shrink-0"
                    >
                      Generate roadmap <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="mt-3 text-xs text-slate-500 text-right w-full">Press Ctrl/Cmd + Enter to generate</p>
                </motion.div>
              )}

              {status === 'loading' && (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-32"
                >
                  <BrainCircuit className="w-12 h-12 text-indigo-400 animate-pulse mb-6 drop-shadow-[0_0_10px_rgba(129,140,248,0.5)]" />
                  <h3 className="text-xl font-medium text-slate-200 mb-2">{loadingText}</h3>
                  <div className="w-64 h-2 bg-[#111827] rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      className="h-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 3.2, ease: "linear" }}
                    />
                  </div>
                </motion.div>
              )}

              {status === 'success' && plan && (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col md:flex-row gap-8"
                >
                  {/* Sidebar Navigation */}
                  <div className="md:w-64 shrink-0 flex flex-col gap-1 border-r border-white/5 pr-6">
                    <div className="mb-6 px-3">
                      <div className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1 drop-shadow-[0_0_8px_rgba(129,140,248,0.3)]">Generated Plan</div>
                      <div className="text-lg font-bold text-white truncate" title={plan.productName}>{plan.productName}</div>
                    </div>
                    
                    <button onClick={() => setActiveTab('overview')} className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'overview' ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20' : 'text-slate-400 hover:bg-white/5 border border-transparent'}`}>
                      <LayoutDashboard className="w-4 h-4" /> Overview
                    </button>
                    <button onClick={() => setActiveTab('requirements')} className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'requirements' ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20' : 'text-slate-400 hover:bg-white/5 border border-transparent'}`}>
                      <FileText className="w-4 h-4" /> Requirements <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${activeTab === 'requirements' ? 'bg-indigo-500/20 text-indigo-200' : 'bg-white/10 text-slate-400'}`}>{plan.metrics.requirements}</span>
                    </button>
                    <button onClick={() => setActiveTab('tasks')} className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'tasks' ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20' : 'text-slate-400 hover:bg-white/5 border border-transparent'}`}>
                      <Code className="w-4 h-4" /> Tasks <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${activeTab === 'tasks' ? 'bg-indigo-500/20 text-indigo-200' : 'bg-white/10 text-slate-400'}`}>{plan.metrics.tasks}</span>
                    </button>
                    <button onClick={() => setActiveTab('roadmap')} className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'roadmap' ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20' : 'text-slate-400 hover:bg-white/5 border border-transparent'}`}>
                      <Target className="w-4 h-4" /> Roadmap <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${activeTab === 'roadmap' ? 'bg-indigo-500/20 text-indigo-200' : 'bg-white/10 text-slate-400'}`}>{plan.metrics.phases}</span>
                    </button>
                    
                    <div className="mt-auto pt-6 border-t border-white/5">
                      <div className="px-3 text-xs text-slate-500 flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-emerald-500" /> Plan generated successfully
                      </div>
                    </div>
                  </div>

                  {/* Main Content Area */}
                  <div className="flex-1 min-h-[400px]">
                    {activeTab === 'overview' && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                        <div>
                          <h3 className="text-xl font-bold text-white mb-2">Product Summary</h3>
                          <p className="text-slate-300 leading-relaxed">{plan.summary}</p>
                        </div>
                        
                        <div className="grid sm:grid-cols-2 gap-6">
                          <div className="bg-[#111827] p-5 rounded-2xl border border-white/5 shadow-inner">
                            <h4 className="flex items-center gap-2 text-sm font-semibold text-white mb-4"><Users className="w-4 h-4 text-indigo-400" /> Target Users</h4>
                            <ul className="space-y-2">
                              {plan.targetUsers.map((user, i) => (
                                <li key={i} className="flex items-center gap-2 text-sm text-slate-400">
                                  <div className="w-1.5 h-1.5 rounded-full bg-slate-600" /> {user}
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div className="bg-[#111827] p-5 rounded-2xl border border-white/5 shadow-inner">
                            <h4 className="flex items-center gap-2 text-sm font-semibold text-white mb-4"><Sparkles className="w-4 h-4 text-amber-400" /> Core Features</h4>
                            <ul className="space-y-2">
                              {plan.features.slice(0, 4).map((feature, i) => (
                                <li key={i} className="flex items-center gap-2 text-sm text-slate-400">
                                  <div className="w-1.5 h-1.5 rounded-full bg-slate-600" /> {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeTab === 'requirements' && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                        <h3 className="text-xl font-bold text-white mb-6">Product Requirements</h3>
                        {plan.requirements.map((req, i) => (
                          <div key={i} className="p-5 bg-[#111827] border border-white/5 rounded-xl shadow-sm hover:border-white/10 transition-colors">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-semibold text-white">{req.title}</h4>
                              <span className={`text-xs px-2 py-1 rounded-md font-medium border ${req.priority === 'High' ? 'bg-red-500/10 text-red-400 border-red-500/20' : req.priority === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'}`}>
                                {req.priority}
                              </span>
                            </div>
                            <p className="text-sm text-slate-400">{req.description}</p>
                          </div>
                        ))}
                      </motion.div>
                    )}

                    {activeTab === 'tasks' && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                        <h3 className="text-xl font-bold text-white mb-6">Development Tasks</h3>
                        <div className="grid gap-3">
                          {plan.tasks.map((task, i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-[#111827] border border-white/5 rounded-lg shadow-sm">
                              <div className="flex items-center gap-3">
                                <div className="w-4 h-4 rounded border-2 border-slate-600" />
                                <span className="text-sm font-medium text-slate-300">{task.title}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-xs text-slate-400 bg-[#0B1020] px-2 py-1 rounded border border-white/5">{task.category}</span>
                                <div className={`w-2 h-2 rounded-full shadow-sm ${task.priority === 'High' ? 'bg-red-500 shadow-[0_0_5px_rgba(239,68,68,0.8)]' : task.priority === 'Medium' ? 'bg-amber-500 shadow-[0_0_5px_rgba(245,158,11,0.8)]' : 'bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.8)]'}`} title={`Priority: ${task.priority}`} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeTab === 'roadmap' && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                        <h3 className="text-xl font-bold text-white mb-6">Execution Roadmap</h3>
                        <div className="relative before:absolute before:inset-y-0 before:left-3.5 before:w-0.5 before:bg-white/10 space-y-8 pl-1">
                          {plan.roadmap.map((phase, i) => (
                            <div key={i} className="relative pl-10">
                              <div className="absolute left-0 top-1.5 w-7 h-7 rounded-full border-4 border-[#0B1020] bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
                              <h4 className="font-bold text-white mb-3">{phase.phase}</h4>
                              <div className="space-y-2">
                                {phase.tasks.map((task, j) => (
                                  <div key={j} className="p-3 bg-[#111827] border border-white/5 rounded-lg text-sm text-slate-300 shadow-sm">
                                    {task}
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
