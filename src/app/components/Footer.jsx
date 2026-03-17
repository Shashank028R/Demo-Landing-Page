import { ArrowRight, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Youtube, Instagram } from "lucide-react";
import Button from "./ui/Button";
import Logo from "./ui/Logo";
import Link from "next/link";

export default function Footer({ data }) {
  // Helper to render the correct icon for contact details
  const renderContactIcon = (type) => {
    switch(type) {
      case 'mail': return <Mail className="w-4 h-4" />;
      case 'phone': return <Phone className="w-4 h-4" />;
      case 'map': return <MapPin className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <footer className="relative pt-32 pb-10 px-6 max-w-7xl mx-auto overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-bankio-accent/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>

      {/* 1. Massive CTA Section */}
      <div className="text-center mb-32 relative z-10">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
          Take Your Event Management Journey
        </p>
        <h2 className="text-4xl md:text-6xl font-bold text-bankio-dark mb-6 leading-tight">
          Ready to Elevate Your <br /> Workflow Beyond?
        </h2>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto mb-10">
          Unlock your potential with our exclusive platform. Sign up today to secure your spot and be the first to experience seamless management for your venue.
        </p>
        <Button variant="dark" className="mx-auto px-8 py-4 text-base">
          Get Started <ArrowRight className="w-5 h-5" />
        </Button>
      </div>

      {/* 2. Footer Navigation Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-16 relative z-10">
        
        {/* Logo Column */}
        <div className="lg:col-span-1">
          <Logo textColor="text-bankio-dark" />
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-bankio-dark mb-6">Quick Links</h4>
          <ul className="space-y-4">
            {data.quickLinks.map((link, i) => (
              <li key={i}><Link href={link.href} className="text-sm text-gray-500 hover:text-bankio-green transition-colors">{link.name}</Link></li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-bold text-bankio-dark mb-6">Support</h4>
          <ul className="space-y-4">
            {data.support.map((link, i) => (
              <li key={i}><Link href={link.href} className="text-sm text-gray-500 hover:text-bankio-green transition-colors">{link.name}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h4 className="font-bold text-bankio-dark mb-6">Contact Us</h4>
          <ul className="space-y-4">
            {data.contact.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-500">
                <span className="mt-0.5">{renderContactIcon(item.icon)}</span>
                <span className="whitespace-pre-line">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h4 className="font-bold text-bankio-dark mb-6">Social</h4>
          <div className="flex flex-wrap gap-3">
            {[Facebook, Twitter, Linkedin, Youtube, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full bg-bankio-dark text-white flex items-center justify-center hover:bg-bankio-accent hover:text-bankio-dark transition-all duration-300 shadow-md">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* 3. Copyright Bar */}
      <div className="border-t border-gray-200 pt-8 text-center relative z-10">
        <p className="text-xs font-semibold text-gray-400">
          © {new Date().getFullYear()} BanquetFlow. All rights reserved.
        </p>
      </div>

    </footer>
  );
}