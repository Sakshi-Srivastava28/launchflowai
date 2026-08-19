"use client";

import { Brain, LayoutList, Route, Activity, BookOpen, Users } from "lucide-react";

export function Features() {
  const features = [
    {
      title: "AI Requirements",
      description: "Turn vague ideas into clear, structured product requirements in seconds.",
      icon: Brain,
    },
    {
      title: "Smart Task Breakdown",
      description: "Automatically break complex features into actionable engineering tasks.",
      icon: LayoutList,
    },
    {
      title: "Product Roadmaps",
      description: "Create realistic execution plans your team can actually follow.",
      icon: Route,
    },
    {
      title: "Progress Intelligence",
      description: "See what is moving, blocked, or falling behind across all active sprints.",
      icon: Activity,
    },
    {
      title: "Living Documentation",
      description: "Keep product decisions, user stories, and technical context together.",
      icon: BookOpen,
    },
    {
      title: "Team Alignment",
      description: "Give product and engineering one shared source of truth.",
      icon: Users,
    },
  ];

  return (
    <section className="relative py-24 bg-[#070A12]" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Everything you need to ship faster.</h2>
          <p className="text-lg text-slate-400">Stop wrestling with generic project management tools. LaunchFlow AI is built specifically for the modern product development lifecycle.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group p-8 rounded-3xl bg-[#0B1020] border border-white/5 hover:border-indigo-500/30 hover:bg-[#111827] hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-[0_10px_30px_-15px_rgba(99,102,241,0.2)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors"></div>
              
              <div className="w-12 h-12 rounded-xl bg-[#151D2E] border border-white/10 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6 text-indigo-400 drop-shadow-[0_0_5px_rgba(129,140,248,0.5)]" />
              </div>
              <h3 className="text-xl font-bold text-slate-200 mb-3 group-hover:text-white transition-colors">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
