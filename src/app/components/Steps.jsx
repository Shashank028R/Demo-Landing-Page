"use client";

import { motion } from "framer-motion";
import { User, Calendar, SlidersHorizontal, Users, Sparkles, ArrowRight, Check, Clock } from "lucide-react";
import Button from "./ui/Button";

// 1. Map the step IDs to the central timeline icons
const stepIcons = {
  1: <User className="w-5 h-5" />,
  2: <Calendar className="w-5 h-5" />,
  3: <SlidersHorizontal className="w-5 h-5" />,
  4: <Users className="w-5 h-5" />
};

// 2. Build the visual mockups for each step
const visualAssets = {
  1: (
    <div className="w-full max-w-sm mx-auto relative">
      <motion.div 
        animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="bg-white p-6 rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-100"
      >
        <div className="h-4 w-32 bg-gray-100 rounded-md mb-6"></div>
        <div className="space-y-4">
          <div>
            <div className="h-3 w-16 bg-gray-100 rounded mb-2"></div>
            <div className="h-10 w-full border border-gray-200 rounded-lg bg-gray-50/50 flex items-center px-3">
              <span className="text-sm text-gray-400">name@venue.com</span>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="h-3 w-20 bg-gray-100 rounded mb-2"></div>
              <div className="h-10 w-full border border-gray-200 rounded-lg bg-gray-50/50"></div>
            </div>
            <div className="flex-1">
              <div className="h-3 w-24 bg-gray-100 rounded mb-2"></div>
              <div className="h-10 w-full border border-gray-200 rounded-lg bg-gray-50/50"></div>
            </div>
          </div>
        </div>
      </motion.div>
      {/* Floating accent element (Magnifying glass effect from image) */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1], rotate: [0, 2, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-6 -left-8 w-40 bg-white/80 backdrop-blur-xl p-3 rounded-xl shadow-xl border border-white flex items-center gap-3 z-10"
      >
        <div className="w-8 h-8 rounded-full bg-bankio-green/10 flex items-center justify-center"><Check className="w-4 h-4 text-bankio-green" /></div>
        <div className="h-3 w-16 bg-gray-200 rounded-full"></div>
      </motion.div>
    </div>
  ),
  2: (
    <div className="w-full max-w-sm mx-auto flex gap-4">
      {/* Calendar Card 1 */}
      <motion.div 
        animate={{ y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="flex-1 bg-white p-4 rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-100"
      >
        <h4 className="text-sm font-bold text-bankio-dark mb-1">February 2025</h4>
        <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {['S','M','T','W','T','F','S'].map((d, i) => <span key={i} className="text-[8px] text-gray-400 font-bold">{d}</span>)}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center">
          {[...Array(28)].map((_, i) => (
            <div key={i} className={`text-[10px] py-1 rounded ${i === 13 ? 'bg-bankio-accent text-bankio-dark font-bold' : 'text-gray-500'}`}>
              {i + 1}
            </div>
          ))}
        </div>
      </motion.div>
      {/* Events List Card */}
      <motion.div 
        animate={{ y: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="w-32 bg-white p-3 rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-100 flex flex-col gap-3"
      >
        {[1, 2].map(i => (
          <div key={i} className="border border-gray-100 rounded-lg p-2 bg-gray-50/50">
            <div className="h-2 w-16 bg-bankio-dark rounded mb-1.5"></div>
            <div className="h-1.5 w-10 bg-gray-300 rounded mb-2"></div>
            <div className="flex -space-x-1">
              <div className="w-4 h-4 rounded-full bg-bankio-accent border border-white"></div>
              <div className="w-4 h-4 rounded-full bg-bankio-green border border-white"></div>
            </div>
          </div>
        ))}
        <div className="mt-auto bg-bankio-dark h-6 rounded-md w-full flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-bankio-accent"></div>
        </div>
      </motion.div>
    </div>
  ),
  3: (
    <div className="w-full max-w-sm mx-auto relative">
      <motion.div 
        animate={{ y: [0, -10, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="bg-white p-5 rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-100"
      >
        <div className="h-3 w-24 bg-gray-200 rounded mb-4"></div>
        <div className="h-10 w-full border border-gray-200 rounded-lg bg-gray-50 flex items-center px-3 mb-4">
          <div className="w-4 h-4 rounded-sm bg-gray-200 mr-2"></div>
          <div className="h-2 w-20 bg-gray-300 rounded"></div>
        </div>
        <div className="flex gap-2 mb-4">
          <div className="flex-1 h-8 border border-gray-200 rounded-md bg-gray-50 flex items-center justify-center"><div className="h-2 w-8 bg-gray-300 rounded"></div></div>
          <div className="flex-1 h-8 border border-gray-200 rounded-md bg-gray-50 flex items-center justify-center"><div className="h-2 w-8 bg-gray-300 rounded"></div></div>
        </div>
        <div className="w-full bg-bankio-dark h-10 rounded-lg flex items-center justify-center">
           <div className="h-2 w-10 bg-bankio-accent rounded-full"></div>
        </div>
      </motion.div>
      <motion.div 
        animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/2 -left-12 -translate-y-1/2 w-24 h-24 bg-white/60 backdrop-blur-md rounded-full border border-white/50 shadow-xl flex items-center justify-center z-10"
      >
        <div className="text-center">
           <div className="text-[10px] text-gray-500 font-bold mb-1">Time</div>
           <div className="text-lg font-bold text-bankio-dark">30m</div>
        </div>
      </motion.div>
    </div>
  ),
  4: (
    <div className="w-full max-w-sm mx-auto flex flex-col items-center">
      <motion.div 
        animate={{ rotate: [-2, 2, -2] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 w-full z-20"
      >
        <h4 className="font-bold text-bankio-dark text-lg mb-4">Catering finalized?</h4>
        <div className="flex items-center gap-4 mb-6">
           <div className="flex items-center gap-2 text-xs font-bold text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full"><Clock className="w-3 h-3" /> 45 mins</div>
           <div className="flex items-center gap-2 text-xs font-bold text-bankio-green bg-bankio-light px-3 py-1.5 rounded-full"><Check className="w-3 h-3" /> Approved</div>
        </div>
        <div className="flex items-center justify-between">
           <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-orange-200 border-2 border-white"></div>
              <div className="w-8 h-8 rounded-full bg-emerald-200 border-2 border-white"></div>
              <div className="w-8 h-8 rounded-full bg-blue-200 border-2 border-white"></div>
           </div>
           <div className="bg-bankio-dark text-bankio-accent text-xs font-bold px-4 py-2 rounded-full">Assign</div>
        </div>
      </motion.div>
      <motion.div 
        animate={{ rotate: [2, -2, 2], y: [-10, -15, -10] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="bg-gray-50 h-20 rounded-b-2xl shadow-md border-b border-l border-r border-gray-200 w-11/12 -mt-4 z-10"
      ></motion.div>
    </div>
  )
};

export default function Steps({ data }) {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="bg-gradient-to-b from-bankio-light/50 to-white rounded-[2.5rem] p-8 md:p-16 lg:p-24 shadow-sm border border-gray-100 relative overflow-hidden">
        
        {/* Soft background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-bankio-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

        {/* Section Header */}
        <div className="text-center mb-24 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100 mb-6">
            <Sparkles className="w-4 h-4 text-bankio-dark" />
            <span className="text-sm font-bold text-bankio-dark">How it Works</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-bankio-dark mb-6">Steps to Seamless Management</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Get started quickly and effortlessly with our intuitive process. Follow these easy steps to maximize productivity and collaboration.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-5xl mx-auto z-10">
          
          {/* The Central Line (Hidden on mobile, visible on md+) */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-transparent via-gray-200 to-transparent -translate-x-1/2"></div>

          <div className="flex flex-col gap-16 md:gap-24">
            {data.map((step, idx) => {
              const isEven = idx % 2 === 0;
              const visual = visualAssets[step.id];

              return (
                <div key={step.id} className="relative flex flex-col md:flex-row items-center justify-between group">
                  
                  {/* The Central Icon */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-2xl border border-gray-100 shadow-md items-center justify-center z-20 text-bankio-dark group-hover:scale-110 group-hover:border-bankio-accent group-hover:text-bankio-green transition-all duration-300">
                    {stepIcons[step.id]}
                  </div>

                  {/* Mobile Icon (Shows only on small screens) */}
                  <div className="md:hidden w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-bankio-dark mb-6">
                    {stepIcons[step.id]}
                  </div>

                  {/* Left Side (Text if even, Visual if odd) */}
                  <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className={`w-full md:w-[45%] ${isEven ? 'text-center md:text-left order-2 md:order-1' : 'order-1'}`}
                  >
                    {isEven ? (
                      <div>
                        <h3 className="text-2xl font-bold text-bankio-dark mb-4">{step.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                      </div>
                    ) : visual}
                  </motion.div>

                  {/* Right Side (Visual if even, Text if odd) */}
                  <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className={`w-full md:w-[45%] ${isEven ? 'order-1 md:order-2 mb-8 md:mb-0' : 'text-center md:text-left order-2 md:order-2 mt-8 md:mt-0'}`}
                  >
                    {isEven ? visual : (
                      <div>
                        <h3 className="text-2xl font-bold text-bankio-dark mb-4">{step.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                      </div>
                    )}
                  </motion.div>

                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Card (Inside the container like the screenshot) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-32 max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10"
        >
          <div className="text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-bold text-bankio-dark mb-2">Ready to Elevate Your Workflow?</h3>
            <p className="text-gray-500">Experience the efficiency and collaboration of our platform. Sign up today.</p>
          </div>
          <Button variant="dark" className="whitespace-nowrap px-8 py-4 cursor-pointer">
            Get Started <ArrowRight className="w-5 h-5" />
          </Button>
        </motion.div>

      </div>
    </section>
  );
}