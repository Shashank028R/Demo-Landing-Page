"use client";

import { motion } from "framer-motion";
import { Sparkles, ClipboardCheck, GitMerge, Zap, Link as LinkIcon, Clock, CheckCircle2, MessageSquare, Move, Filter, Paperclip, Activity, CalendarDays, Network, AlertCircle, UserPlus, Search, ChevronDown, ArrowRight } from "lucide-react";
import Button from "./ui/Button";

// 1. Map ALL the sub-feature IDs to actual icons
const subFeatureIcons = {
  task: <ClipboardCheck className="w-5 h-5 text-bankio-dark" />,
  routing: <GitMerge className="w-5 h-5 text-bankio-dark" />,
  triggers: <Zap className="w-5 h-5 text-bankio-dark" />,
  integrations: <LinkIcon className="w-5 h-5 text-bankio-dark" />,
  dragDrop: <Move className="w-5 h-5 text-bankio-dark" />,
  filters: <Filter className="w-5 h-5 text-bankio-dark" />,
  attachments: <Paperclip className="w-5 h-5 text-bankio-dark" />,
  tracker: <Activity className="w-5 h-5 text-bankio-dark" />,
  timeline: <CalendarDays className="w-5 h-5 text-bankio-dark" />,
  dependency: <Network className="w-5 h-5 text-bankio-dark" />,
  critical: <AlertCircle className="w-5 h-5 text-bankio-dark" />
};

// 2. Build the visual assets for all 3 sections
const visualAssets = {
  workflow: (
    <div className="relative w-full h-full min-h-[500px] flex items-center justify-center">
      <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[5%] left-0 w-64 bg-white p-5 rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-100 z-20">
        <h4 className="font-bold text-bankio-dark mb-2">Catering Integration</h4>
        <p className="text-xs text-gray-500 mb-4">Add a field in the portal to let the client select their menu preferences.</p>
        <div className="flex items-center justify-between">
          <span className="bg-bankio-light text-bankio-green text-xs font-bold px-3 py-1 rounded-md">Food & Bev</span>
          <div className="flex items-center gap-2 text-xs text-gray-400"><Clock className="w-3 h-3" /> Tomorrow</div>
        </div>
      </motion.div>

      <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute top-[20%] right-0 w-72 bg-white p-5 rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] border border-gray-100 z-10">
        <h4 className="font-bold text-bankio-dark mb-3">Floor Plan Design</h4>
        <div className="w-full h-24 bg-gray-50 rounded-xl border border-gray-100 mb-4 flex items-center justify-center relative overflow-hidden">
           <div className="w-8 h-8 rounded-full border-2 border-bankio-green/30 absolute left-4 top-4"></div>
           <div className="w-12 h-6 bg-bankio-dark rounded absolute right-6 bottom-4"></div>
           <div className="w-10 h-10 rounded-full border-2 border-bankio-accent/50 absolute top-6 right-10"></div>
        </div>
        <div className="flex items-center justify-between">
          <span className="bg-bankio-accent/20 text-bankio-dark text-xs font-bold px-3 py-1 rounded-md">Layouts</span>
          <div className="flex items-center gap-1 text-xs text-gray-400"><MessageSquare className="w-3 h-3" /> 5</div>
        </div>
      </motion.div>

      <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className="absolute bottom-[10%] left-[10%] w-60 bg-white p-5 rounded-2xl shadow-[0_15px_30px_-15px_rgba(0,0,0,0.1)] border border-gray-100 z-30">
        <h4 className="font-bold text-bankio-dark mb-4">Finalize Decor</h4>
        <div className="flex items-center justify-between border-t border-gray-50 pt-3">
          <span className="bg-purple-50 text-purple-600 text-xs font-bold px-3 py-1 rounded-md">Planning</span>
          <div className="flex items-center gap-1 text-xs text-green-600 font-medium"><CheckCircle2 className="w-4 h-4" /> Done</div>
        </div>
      </motion.div>
    </div>
  ),
  collaboration: (
    <div className="relative w-full h-full min-h-[500px] flex flex-col items-center justify-center gap-4">
      {/* Dropdown Card */}
      <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="w-72 bg-white p-4 rounded-xl shadow-[0_15px_30px_-15px_rgba(0,0,0,0.08)] border border-gray-100 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <UserPlus className="w-5 h-5 text-gray-400" />
          <span className="font-semibold text-bankio-dark text-sm">Assign task to</span>
        </div>
        <ChevronDown className="w-4 h-4 text-gray-400" />
      </motion.div>

      {/* Main List Card */}
      <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className="w-80 bg-white p-5 rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] border border-gray-100 z-10">
        {/* Fake Search */}
        <div className="w-full bg-gray-50 rounded-lg p-2.5 flex items-center justify-between border border-gray-100 mb-6">
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-400">Search</span>
          </div>
          <div className="flex gap-1">
            <span className="bg-white border border-gray-200 text-gray-400 text-[10px] px-1.5 py-0.5 rounded shadow-sm">⌘</span>
            <span className="bg-white border border-gray-200 text-gray-400 text-[10px] px-1.5 py-0.5 rounded shadow-sm">F</span>
          </div>
        </div>
        {/* User List */}
        <div className="flex flex-col gap-5">
          {[ 
            { name: "Angela Smith", tasks: "16", color: "bg-orange-100 text-orange-600" },
            { name: "Karen William", tasks: "25", color: "bg-emerald-100 text-emerald-600" },
            { name: "Samantha William", tasks: "35", color: "bg-purple-100 text-purple-600" },
            { name: "Andy Hope", tasks: "12", color: "bg-blue-100 text-blue-600" }
          ].map((user, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full ${user.color} flex items-center justify-center font-bold text-xs`}>{user.name.charAt(0)}</div>
                <span className="font-semibold text-bankio-dark text-sm">{user.name}</span>
              </div>
              <span className="text-xs text-gray-400">{user.tasks} tasks in progress</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  ),
  planning: (
    <div className="relative w-full h-full min-h-[500px] flex flex-col items-center justify-center gap-4">
      {/* Main Chart Card */}
      <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] border border-gray-100 z-10">
        <p className="text-xs font-semibold text-gray-400 mb-1">Project Lists</p>
        <h4 className="font-bold text-bankio-dark text-xl mb-8">24 Projects</h4>
        
        {/* Abstract Bar Chart */}
        <div className="flex items-end justify-between h-24 mb-8">
          {[40, 60, 30, 80, 50, 90, 45, 70, 55, 85].map((height, i) => (
            <div key={i} className="flex flex-col items-center gap-1 w-3">
              <div className="w-2 h-2 rounded-full bg-bankio-accent/50"></div>
              <div className="w-full rounded-full bg-bankio-dark/80" style={{ height: `${height}%` }}></div>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center text-sm font-semibold text-bankio-dark mb-3">
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-bankio-dark"></div>Product sales</div>
          <span>$7,213</span>
        </div>
        <div className="flex justify-between items-center text-sm font-semibold text-bankio-dark">
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-bankio-accent"></div>Subscriptions</div>
          <span className="text-gray-400">$5,662</span>
        </div>
      </motion.div>

      {/* Mini Stat Cards */}
      <div className="flex gap-4 w-full max-w-sm z-20">
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className="flex-1 bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex items-end justify-between">
          <div>
            <p className="text-[10px] text-gray-400 font-semibold mb-1">Realtime users</p>
            <h5 className="font-bold text-bankio-dark text-lg">635</h5>
            <span className="text-[10px] text-bankio-green font-bold">+21.01%</span>
          </div>
          {/* Fake Sparkline */}
          <svg className="w-12 h-6 text-bankio-dark" fill="none" viewBox="0 0 50 20" stroke="currentColor" strokeWidth="2"><path d="M0 15 Q 10 5, 20 10 T 35 5 T 50 15" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </motion.div>

        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }} className="flex-1 bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex items-end justify-between">
          <div>
            <p className="text-[10px] text-gray-400 font-semibold mb-1">Total visits</p>
            <h5 className="font-bold text-bankio-dark text-lg">325k</h5>
            <span className="text-[10px] text-bankio-green font-bold">+18.34%</span>
          </div>
          {/* Fake Sparkline */}
          <svg className="w-12 h-6 text-bankio-accent" fill="none" viewBox="0 0 50 20" stroke="currentColor" strokeWidth="2"><path d="M0 10 Q 15 20, 25 10 T 40 15 T 50 5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </motion.div>
      </div>
    </div>
  )
};

export default function Features({ data }) {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto space-y-12">
      {data.map((feature, idx) => {
        const visuals = visualAssets[feature.id];
        
        // Alternate the layout direction for every other feature
        const isReversed = idx % 2 !== 0;

        return (
          <div 
            key={feature.id} 
            className={`bg-gradient-to-br from-bankio-light to-white rounded-[2.5rem] p-8 md:p-16 shadow-sm border border-gray-100 flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 relative overflow-hidden`}
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-bankio-accent/10 rounded-full blur-[100px] pointer-events-none"></div>

            {/* Text Side */}
            <div className="flex-1 w-full z-10">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100 mb-8">
                <Sparkles className="w-4 h-4 text-bankio-dark" />
                <span className="text-sm font-bold text-bankio-dark">{feature.badge}</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-bankio-dark mb-6 leading-tight">
                {feature.title}
              </h2>
              <p className="text-gray-600 text-lg mb-10 max-w-xl">
                {feature.desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10 border-t border-gray-200 pt-10 mb-10">
                {feature.subFeatures.map((sub) => (
                  <div key={sub.id} className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-bankio-light flex items-center justify-center">
                        {subFeatureIcons[sub.id]}
                      </div>
                      <h4 className="font-bold text-bankio-dark text-base md:text-lg">{sub.title}</h4>
                    </div>
                    <p className="text-gray-500 text-sm">{sub.desc}</p>
                  </div>
                ))}
              </div>

              <Button variant="dark" className="px-8 py-3.5 text-base w-fit cursor-pointer">
                Get Started <ArrowRight className="w-5 h-5" />
              </Button>
            </div>

            {/* Visuals Side */}
            <div className="flex-1 w-full z-10">
              {visuals}
            </div>

          </div>
        );
      })}
    </section>
  );
}