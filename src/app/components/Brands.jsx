export default function Brands({ companies }) {
  return (
    <section className="py-10 border-b border-gray-100 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-sm font-semibold text-gray-400 mb-6 uppercase tracking-wider">
          Trusted by 100+ hospitality businesses
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {companies.map((company) => (
            <span key={company.id} className="text-xl md:text-2xl font-bold text-bankio-dark">
              {company.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}