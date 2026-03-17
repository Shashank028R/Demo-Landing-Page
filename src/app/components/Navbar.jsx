"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

// Updated import paths pointing to the UI folder
import Button from "./ui/Button";
import Logo from "./ui/Logo";
import NavLink from "./ui/NavLink";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Features", "How it Works", "Testimonials", "Pricing", "FAQ"];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
        className={`fixed left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl rounded-full transition-all duration-300 border ${
          isScrolled
            ? "top-4 bg-bankio-dark/80 backdrop-blur-xl border-white/10 shadow-2xl py-3"
            : "top-6 bg-white/10 backdrop-blur-md border-white/20 shadow-lg py-4"
        } px-6 md:px-8`}
      >
        <div className="flex items-center justify-between">
          
          <Logo textColor="text-white" />
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navItems.map((item) => (
              <NavLink key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}>
                {item}
              </NavLink>
            ))}
          </div>

          <div className="hidden md:flex items-center">
            <Button variant="primary">Get Started</Button>
          </div>

          <button 
            className="md:hidden text-white p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-24 left-[5%] w-[90%] bg-bankio-dark border border-white/10 rounded-3xl p-6 z-40 shadow-2xl md:hidden flex flex-col gap-4"
        >
          {navItems.map((item) => (
            <NavLink key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}>
              {item}
            </NavLink>
          ))}
          <Button variant="primary" className="mt-2 w-full py-3">
            Get Started
          </Button>
        </motion.div>
      )}
    </>
  );
}