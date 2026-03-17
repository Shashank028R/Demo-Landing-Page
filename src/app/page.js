import Navbar from "./components/Navbar"; // (If these give an error, change "./" to "../")
import Hero from "./components/Hero";
import HeroVisual from "./components/HeroVisual";
import Features from "./components/Features";
import Steps from "./components/Steps";
import Pricing from "./components/Pricing";
import Faq from "./components/Faq";
import ScrollReveal from "./components/ScrollReveal";
import Button from "./components/ui/Button";

// Import ALL our dynamic data
import { faqData, brandsData, featuresData, stepsData } from "../data/mockData";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero section */}
      <ScrollReveal delay={0.1}>
        <Hero />
      </ScrollReveal>

      {/* The Dashboard visual and Trusted Brands */}
      <HeroVisual 
        companies={brandsData} 
        screenshotUrl="/dashboard.png" 
      />

      {/* Features section WITH the data prop added */}
      <ScrollReveal delay={0.2}>
        <Features data={featuresData} />
      </ScrollReveal>

      {/* Steps section WITH the data prop added */}
      <ScrollReveal delay={0.2}>
        <Steps data={stepsData} />
      </ScrollReveal>

      {/* Pricing section */}
      <ScrollReveal delay={0.2}>
        <Pricing />
      </ScrollReveal>

      {/* FAQ section WITH the data prop */}
      <ScrollReveal delay={0.2}>
        <Faq data={faqData} />
      </ScrollReveal>
      
      {/* Footer */}
      <ScrollReveal delay={0.2}>
        <footer className="bg-bankio-dark text-white py-16 text-center mt-10 rounded-t-[3rem] mx-4 md:mx-8 mb-4">
          <h2 className="text-3xl font-bold mb-6">Ready to Elevate Your Workflow Beyond?</h2>
          
          <Button variant="primary" className="mx-auto mb-12">
            Start Your Free Trial
          </Button>
          
          <div className="border-t border-white/10 pt-8 text-sm text-gray-400">
            © {new Date().getFullYear()} BanquetFlow. All rights reserved.
          </div>
        </footer>
      </ScrollReveal>
    </main>
  );
}