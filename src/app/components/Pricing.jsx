"use client";

import { motion } from "framer-motion";
import { CreditCard, CheckCircle2, Sparkles } from "lucide-react";
import Button from "./ui/Button";

export default function Pricing({ data }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="bg-gradient-to-br from-bankio-light/60 to-white rounded-[2.5rem] p-8 md:p-16 lg:p-24 shadow-sm border border-gray-100 relative overflow-hidden">
        
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-bankio-accent/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="text-center mb-16 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100 mb-6">
            <CreditCard className="w-4 h-4 text-bankio-dark" />
            <span className="text-sm font-bold text-bankio-dark">Pricing</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-bankio-dark mb-6">Simple, Transparent <br/> Plan and Pricing</h2>
          <p className="text-gray-600 text-lg">
            Receive unlimited credits when you pay yearly, and save on your plan.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8 relative z-10 max-w-6xl mx-auto"
        >
          {data.map((plan) => (
            <motion.div 
              key={plan.id}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              // 1. Added 'group', 'overflow-hidden', and 'cursor-pointer'
              className="group bg-white rounded-3xl shadow-lg shadow-gray-200/40 border border-gray-100 flex flex-col relative overflow-hidden cursor-pointer"
            >
              {/* 2. The Animated Background Fill */}
              {/* It starts at h-0 at the bottom, and grows to h-full on group hover */}
              <div className="absolute bottom-0 left-0 w-full h-0 bg-bankio-light/80 transition-all duration-500 ease-out group-hover:h-full z-0"></div>

              {/* 3. Content Wrapper (z-10 keeps the text above the background fill) */}
              <div className="relative z-10 p-8 flex flex-col h-full">
                
                {/* Header section */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-gray-400">{plan.target}</span>
                    {plan.isPopular && (
                      <span className="bg-white text-bankio-dark text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1 border border-bankio-green/10 shadow-sm">
                        <Sparkles className="w-3 h-3 text-bankio-green" /> Most Popular
                      </span>
                    )}
                  </div>
                  <h3 className="text-3xl font-bold text-bankio-dark mb-4">{plan.name}</h3>
                  <p className="text-gray-500 text-sm h-16 transition-colors duration-300 group-hover:text-bankio-dark/70">{plan.desc}</p>
                </div>

                {/* Price section */}
                <div className="mb-8 flex items-end gap-1">
                  <span className="text-5xl font-extrabold text-bankio-dark">{plan.price}</span>
                  <span className="text-gray-400 font-medium mb-1 transition-colors duration-300 group-hover:text-gray-500">/month</span>
                </div>

                {/* Divider */}
                <div className="w-full h-[1px] bg-gray-100 mb-8 transition-colors duration-300 group-hover:bg-bankio-green/10"></div>

                {/* Features List */}
                <div className="flex-1 mb-10">
                  <p className="text-sm font-bold text-bankio-dark mb-4">What's included</p>
                  <ul className="space-y-4">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <CheckCircle2 className={`w-5 h-5 shrink-0 ${plan.isPopular ? 'text-bankio-green' : 'text-bankio-dark'}`} />
                        <span className="text-gray-600 text-sm font-medium transition-colors duration-300 group-hover:text-bankio-dark">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <Button 
                  variant={plan.isPopular ? "dark" : "outline"} 
                  className={`w-full py-4 cursor-pointer ${plan.isPopular ? 'shadow-xl shadow-bankio-dark/20' : ''}`}
                >
                  {plan.buttonText}
                </Button>

              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}