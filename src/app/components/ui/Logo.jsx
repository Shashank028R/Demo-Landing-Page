import Link from "next/link";

export default function Logo({ textColor = "text-white" }) {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <div className="w-8 h-8 bg-bankio-accent rounded-md flex items-center justify-center transition-transform group-hover:scale-105 shrink-0">
        <span className="text-bankio-dark font-bold text-xl">B</span>
      </div>
      <span className={`font-bold text-xl tracking-tight ${textColor}`}>BanquetFlow</span>
    </Link>
  );
}