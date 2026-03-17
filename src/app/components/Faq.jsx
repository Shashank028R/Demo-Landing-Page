"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Faq({ data }) {
  const [openIndex, setOpenIndex] = useState(0); // Make the first one open by default!

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-6 max-w-4xl mx-auto" id="faq">
      <div className="text-center mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100 mb-6">
          <HelpCircle className="w-4 h-4 text-bankio-dark" />
          <span className="text-sm font-bold text-bankio-dark">Frequently Asked Questions</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-bankio-dark mb-6">
          Explore Common Questions <br /> About Our Platform
        </h2>
        <p className="text-gray-600 text-lg">
          Find answers to frequently asked questions. Learn about features, security, and more.
        </p>
      </div>

      <div className="space-y-4 relative z-10">
        {data.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <motion.div 
              key={index} 
              className={`rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer border ${
                isOpen 
                  ? "bg-white shadow-[0_15px_30px_-10px_rgba(0,0,0,0.05)] border-white" 
                  : "bg-white/40 border-gray-200/60 hover:bg-white/70"
              }`}
              onClick={() => toggleFaq(index)}
              layout
            >
              <div className="flex items-center justify-between p-6">
                <span className={`font-bold text-lg transition-colors duration-300 ${isOpen ? 'text-bankio-dark' : 'text-gray-700'}`}>
                  {faq.question}
                </span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${isOpen ? 'bg-bankio-light' : 'bg-transparent'}`}>
                  <ChevronDown 
                    className={`w-5 h-5 text-bankio-dark transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`} 
                  />
                </div>
              </div>
              
              {/* AnimatePresence allows Framer Motion to animate the component out when it's removed from the DOM */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-gray-500 leading-relaxed border-t border-gray-50 pt-4 mt-2">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}