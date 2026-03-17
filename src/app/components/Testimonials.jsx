"use client";

import { motion } from "framer-motion";
import { Star, MessageSquareQuote } from "lucide-react";

export default function Testimonials({ data }) {
  // Split data into two rows for the staggered marquee effect
  const row1 = data.slice(0, 3);
  const row2 = data.slice(3, 6);

  // Reusable card component
  const TestimonialCard = ({ item }) => (
    <div className="w-[350px] md:w-[400px] bg-white p-8 rounded-3xl shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] border border-gray-100 flex-shrink-0 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 text-bankio-dark fill-bankio-dark" />
          ))}
        </div>
        <p className="text-gray-600 text-sm leading-relaxed mb-8">
          "{item.text}"
        </p>
      </div>
      <div className="flex items-center gap-4">
        <img src={item.avatar} alt={item.name} className="w-12 h-12 rounded-full border-2 border-bankio-light" />
        <div>
          <h4 className="font-bold text-bankio-dark text-sm">{item.name}</h4>
          <span className="text-xs text-gray-400">{item.role}</span>
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto overflow-hidden" id="testimonials">
      <div className="bg-gradient-to-br from-bankio-light/40 to-white rounded-[2.5rem] py-16 md:py-24 shadow-sm border border-gray-100 relative">
        
        {/* Header Section */}
        <div className="text-center mb-16 relative z-10 px-6">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100 mb-6">
            <MessageSquareQuote className="w-4 h-4 text-bankio-dark" />
            <span className="text-sm font-bold text-bankio-dark">Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-bankio-dark mb-6">Used by More Than 100+ Businesses</h2>
          <p className="text-gray-600 text-lg">
            Hear what they say about BanquetFlow and why you should choose us.
          </p>
        </div>

        {/* Marquee Container with edge fading */}
        <div className="relative flex flex-col gap-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          
          {/* Row 1: Scrolling Left */}
          <div className="flex w-max">
            <motion.div 
              animate={{ x: ["0%", "-50%"] }} 
              transition={{ ease: "linear", duration: 35, repeat: Infinity }}
              className="flex gap-6 pr-6"
            >
              {/* Duplicate the array so it loops seamlessly */}
              {[...row1, ...row1].map((item, idx) => (
                <TestimonialCard key={idx} item={item} />
              ))}
            </motion.div>
          </div>

          {/* Row 2: Scrolling Right */}
          <div className="flex w-max">
            <motion.div 
              // Notice we start at -50% and move to 0% to scroll the opposite direction
              animate={{ x: ["-50%", "0%"] }} 
              transition={{ ease: "linear", duration: 40, repeat: Infinity }}
              className="flex gap-6 pr-6"
            >
              {[...row2, ...row2].map((item, idx) => (
                <TestimonialCard key={idx} item={item} />
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}