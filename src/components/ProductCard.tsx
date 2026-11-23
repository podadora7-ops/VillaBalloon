import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({ p }: { p: Product }) {
  const second = p.images[1];
  return (
    <Link to="/producto/$id" params={{ id: p.id }} className="group block">
      <div className="relative aspect-square overflow-hidden border border-foreground/15 bg-card">
        <img src={p.images[0]} alt={p.name} loading="lazy" className={`h-full w-full transition duration-700 ease-out group-hover:scale-[1.025] ${p.kind === "diamond" ? "object-contain" : "object-cover"}`} />
        {second && <img src={second} alt="" loading="lazy" className={`absolute inset-0 h-full w-full opacity-0 transition duration-500 group-hover:opacity-100 ${p.kind === "diamond" ? "object-contain" : "object-cover"}`} />}
        <span className="absolute bottom-0 left-0 bg-accent px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-accent-foreground md:text-[10px]">{p.level}</span>
      </div>
      <div className="mt-3 border-t border-foreground/35 pt-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-xl leading-[0.95] transition-colors group-hover:text-primary md:text-2xl">{p.name}</h3>
          <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
        </div>
        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="text-[9px] font-medium uppercase tracking-[0.14em] text-muted-foreground md:text-[10px]">{p.category}</p>
          <p className="text-xs font-semibold md:text-sm">{formatPrice(p.price)}</p>
        </div>
      </div>
    </Link>
  );
}
