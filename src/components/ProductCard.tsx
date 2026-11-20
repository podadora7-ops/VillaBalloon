import { Link } from "@tanstack/react-router";
import { formatPrice, sizeList, type Product } from "@/lib/products";

export function ProductCard({ p }: { p: Product }) {
  const second = p.images[1];
  return (
    <Link to="/producto/$id" params={{ id: p.id }} className="group block">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-card">
        <img src={p.images[0]} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        {second && <img src={second} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-500 group-hover:opacity-100" />}
        <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium">{p.level}</span>
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="font-sans font-medium leading-tight">{p.name}</h3>
          <p className="text-sm text-muted-foreground">{p.category}</p>
          <p className="mt-1 text-xs font-medium text-muted-foreground">Tamaños: {sizeList}</p>
        </div>
        <p className="font-bold text-primary">{formatPrice(p.price)}</p>
      </div>
    </Link>
  );
}
