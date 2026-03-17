import Navbar from "./components/Navbar"; // (If these give an error, change "./" to "../")
import Hero from "./components/Hero";
import HeroVisual from "./components/HeroVisual";
import Features from "./components/Features";
import Steps from "./components/Steps";
import Pricing from "./components/Pricing";
import Faq from "./components/Faq";
import ScrollReveal from "./components/ScrollReveal";
import Button from "./components/ui/Button";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

// Import ALL our dynamic data
import { faqData, brandsData, featuresData, stepsData, pricingData, testimonialsData, footerData } from "../data/mockData";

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

      <ScrollReveal delay={0.2}>
        <Testimonials data={testimonialsData} />
      </ScrollReveal>

      {/* Pricing section */}
      <ScrollReveal delay={0.2}>
        <Pricing data={pricingData} />
      </ScrollReveal>

      {/* FAQ section */}
      <ScrollReveal delay={0.2}>
        <Faq data={faqData} />
      </ScrollReveal>
      
      {/* NEW Footer section replacing the old hardcoded HTML */}
      <ScrollReveal delay={0.2}>
        <Footer data={footerData} />
      </ScrollReveal>

    </main>
  );
}