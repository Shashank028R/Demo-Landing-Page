import { Check } from "lucide-react";

export default function Pricing() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto text-center">
      <h2 className="text-4xl font-bold text-bankio-dark mb-4">Simple, Transparent Pricing</h2>
      <p className="text-gray-600 mb-16">Choose the plan that fits your venue's capacity.</p>

      <div className="grid md:grid-cols-3 gap-8 text-left">
        {/* Basic Plan */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col">
          <h3 className="text-xl font-bold text-bankio-dark">Basic</h3>
          <p className="text-gray-500 text-sm mt-2">Perfect for single small venues.</p>
          <div className="my-6 text-4xl font-bold">$49 <span className="text-lg text-gray-500 font-normal">/mo</span></div>
          <button className="w-full py-3 rounded-full border-2 border-bankio-dark text-bankio-dark font-bold hover:bg-gray-50 transition">Get Started</button>
          <ul className="mt-8 space-y-4 flex-1">
            {['Up to 5 events/month', 'Basic seating charts', 'Email support'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-600"><Check className="w-5 h-5 text-bankio-accent bg-bankio-dark rounded-full p-1" /> {item}</li>
            ))}
          </ul>
        </div>

        {/* Pro Plan */}
        <div className="bg-bankio-green p-8 rounded-3xl border border-bankio-dark shadow-xl text-white transform md:-translate-y-4 flex flex-col">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-bankio-accent">Pro</h3>
            <span className="bg-white/20 text-xs font-bold px-3 py-1 rounded-full">POPULAR</span>
          </div>
          <p className="text-gray-300 text-sm mt-2">For busy banquet halls and hotels.</p>
          <div className="my-6 text-4xl font-bold">$99 <span className="text-lg text-gray-300 font-normal">/mo</span></div>
          <button className="w-full py-3 rounded-full bg-bankio-accent text-bankio-dark font-bold hover:bg-lime-400 transition">Get Started</button>
          <ul className="mt-8 space-y-4 flex-1">
            {['Unlimited events', 'Advanced floor plans', 'Staff management', 'Priority 24/7 support'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-200"><Check className="w-5 h-5 text-bankio-dark bg-bankio-accent rounded-full p-1" /> {item}</li>
            ))}
          </ul>
        </div>

        {/* Enterprise Plan */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col">
          <h3 className="text-xl font-bold text-bankio-dark">Enterprise</h3>
          <p className="text-gray-500 text-sm mt-2">For multi-location event groups.</p>
          <div className="my-6 text-4xl font-bold">$249 <span className="text-lg text-gray-500 font-normal">/mo</span></div>
          <button className="w-full py-3 rounded-full border-2 border-bankio-dark text-bankio-dark font-bold hover:bg-gray-50 transition">Contact Sales</button>
          <ul className="mt-8 space-y-4 flex-1">
            {['Multi-venue management', 'Custom integrations', 'Dedicated account manager'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-600"><Check className="w-5 h-5 text-bankio-accent bg-bankio-dark rounded-full p-1" /> {item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}