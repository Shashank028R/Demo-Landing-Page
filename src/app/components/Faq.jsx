"use client"; // Needed for interactivity (clicking to open/close)

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Faq({ data }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-6 max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-bankio-dark mb-4">
          Explore Common Questions
        </h2>
        <p className="text-gray-600">Everything you need to know about the product and billing.</p>
      </div>

      <div className="space-y-4">
        {/* We map over the data passed from the backend/mock file */}
        {data.map((faq, index) => (
          <div 
            key={index} 
            className="border border-gray-200 rounded-2xl bg-white overflow-hidden transition-all duration-300 shadow-sm"
          >
            <button
              onClick={() => toggleFaq(index)}
              className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
            >
              <span className="font-bold text-bankio-dark text-lg">{faq.question}</span>
              <ChevronDown 
                className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                  openIndex === index ? "rotate-180 text-bankio-accent" : ""
                }`} 
              />
            </button>
            
            {/* Answer Section */}
            <div 
              className={`px-6 text-gray-600 overflow-hidden transition-all duration-300 ease-in-out ${
                openIndex === index ? "max-h-40 pb-6 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              {faq.answer}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}