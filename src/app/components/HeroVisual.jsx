"use client";

import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";

export default function HeroVisual({ companies, screenshotUrl }) {
  return (
    <div className="relative z-10 -mt-4 pb-20">
      <ScrollReveal delay={0.2}>
        <div className="max-w-6xl mx-auto px-6">
          
          {/* Floating Dashboard Image */}
          <div className="relative mx-auto max-w-5xl">
            
            {/* Soft glowing orb behind the dashboard to make it pop */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-bankio-accent/20 blur-[100px] rounded-full -z-10"></div>
            
            {/* The maskImage CSS property creates the fade-out effect at the bottom.
              It goes from 100% visible (black) to 0% visible (transparent).
            */}
            <div 
              className="relative rounded-t-2xl overflow-hidden shadow-2xl border-t border-l border-r border-white/10"
              style={{ 
                WebkitMaskImage: 'linear-gradient(to bottom, black 65%, transparent 100%)',
                maskImage: 'linear-gradient(to bottom, black 65%, transparent 100%)' 
              }}
            >
              {/* Mac Header (Optional, but looks nice. You can delete this div if your screenshot already has a header) */}
              <div className="w-full h-10 bg-white/10 backdrop-blur-md border-b border-white/10 flex items-center px-4 gap-2 shrink-0">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              
              <img 
                src={screenshotUrl} 
                alt="Dashboard Interface" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

        </div>
      </ScrollReveal>

      {/* Animated Logos Section */}
      <ScrollReveal delay={0.4}>
        <div className="text-center pt-2 relative z-20">
          <p className="text-sm font-semibold text-gray-500 mb-8 uppercase tracking-wider">
            Trusted by 100+ hospitality businesses
          </p>
          
          {/* Container with faded edges left and right 
          */}
          <div className="overflow-hidden whitespace-nowrap flex items-center w-full max-w-6xl mx-auto [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            
            {/* Framer Motion Infinite Scroll Animation */}
            <motion.div 
              className="flex gap-16 md:gap-24 items-center pl-16 md:pl-24"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ ease: "linear", duration: 20, repeat: Infinity }}
            >
              {/* We duplicate the array (...companies, ...companies) so the loop is perfectly seamless */}
              {[...companies, ...companies].map((company, index) => (
                <span key={index} className="text-xl md:text-2xl font-bold text-gray-400 hover:text-bankio-dark transition-colors inline-block grayscale hover:grayscale-0">
                  {company.name}
                </span>
              ))}
            </motion.div>

          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}