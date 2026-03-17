export default function Button({ children, variant = "primary", className = "", ...props }) {
  const baseStyles = "px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2"; // Added 'gap-2' for icon spacing
  
  const variants = {
    primary: "bg-bankio-accent text-bankio-dark hover:bg-lime-400 hover:scale-105 shadow-[0_0_15px_rgba(203,251,69,0.3)]",
    secondary: "bg-white/10 text-white backdrop-blur-md border border-white/20 hover:bg-white/20",
    // Upgraded 'dark' variant to have a subtle glow and smoother hover state
    dark: "bg-bankio-dark text-white hover:bg-bankio-green shadow-lg shadow-bankio-dark/20 hover:shadow-bankio-green/30 hover:-translate-y-0.5",
    outline: "border-2 border-bankio-dark text-bankio-dark hover:bg-gray-50"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}