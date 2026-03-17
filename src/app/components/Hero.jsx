"use client";

import Button from "./ui/Button";

export default function Hero() {
  return (
    <section className="relative pt-32 px-6">
      {/* Notice the h-[120vh] - we made the gradient taller so it flows 
        seamlessly behind the dashboard image in the next component 
      */}
      <div className="absolute top-0 left-0 w-full h-[120vh] bg-gradient-to-b from-bankio-dark via-bankio-green to-bankio-light -z-10" />
      
      <div className="max-w-5xl mx-auto text-center mt-10">
        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight mb-6">
          The Fastest Way to <br className="hidden md:block" /> Manage Your Banquet
        </h1>
        <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
          Streamline bookings, coordinate with staff, and visualize your event spaces all in one intuitive platform designed for hospitality professionals.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Button variant="primary" className="text-lg px-8 py-4">
            Start for free
          </Button>
          <Button variant="secondary" className="text-lg px-8 py-4">
            Book a Demo
          </Button>
        </div>
      </div>
    </section>
  );
}