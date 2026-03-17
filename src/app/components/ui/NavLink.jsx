import Link from "next/link";

export default function NavLink({ href, children }) {
  return (
    <Link 
      href={href} 
      className="relative text-gray-200 hover:text-white transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-bankio-accent after:transition-all hover:after:w-full"
    >
      {children}
    </Link>
  );
}