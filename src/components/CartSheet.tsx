import { Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useCart } from "@/components/CartProvider";
import { products, formatPrice } from "@/lib/products";
import { cartTotal, orderMessage, resolveLines } from "@/lib/cart";
import { whatsappUrl } from "@/lib/contact";
import { WhatsAppGlyph } from "@/components/WhatsAppButton";

export function CartSheet() {
  const { lines, open, setOpen, setQty, remove, clear } = useCart();
  const items = resolveLines(lines, products);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col rounded-none border-l border-foreground bg-background p-0 sm:max-w-md">
        <SheetHeader className="border-b border-foreground px-6 py-5 text-left">
          <SheetTitle className="font-display text-3xl leading-none">Tu carrito</SheetTitle>
          <SheetDescription className="text-xs">Envía tu pedido por WhatsApp y te atendemos en persona.</SheetDescription>
        </SheetHeader>
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="font-display text-2xl">Tu carrito está vacío.</p>
            <a href="/#tienda" onClick={() => setOpen(false)} className="border-b border-foreground pb-1 text-[11px] font-semibold uppercase tracking-[0.16em]">Ver colección</a>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6">
              {items.map(({ product: p, qty }) => (
                <li key={p.id} className="grid grid-cols-[4.5rem_minmax(0,1fr)_auto] gap-4 border-b border-foreground/20 py-4">
                  <Link to="/producto/$id" params={{ id: p.id }} onClick={() => setOpen(false)} className="block border border-foreground/20">
                    <img src={p.images[0]} alt="" className="aspect-square w-full object-cover" />
                  </Link>
                  <div className="min-w-0">
                    <p className="truncate font-display text-lg leading-tight">{p.name}</p>
                    <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">{p.category} · {formatPrice(p.price)}</p>
                    <div className="mt-2 inline-flex items-center border border-foreground">
                      <button aria-label={`Quitar uno de ${p.name}`} onClick={() => setQty(p.id, qty - 1)} className="p-1.5 hover:bg-secondary"><Minus className="h-3.5 w-3.5" /></button>
                      <span className="w-8 text-center text-sm" data-testid="cart-qty">{qty}</span>
                      <button aria-label={`Añadir uno de ${p.name}`} onClick={() => setQty(p.id, qty + 1)} className="p-1.5 hover:bg-secondary"><Plus className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <button aria-label={`Eliminar ${p.name}`} onClick={() => remove(p.id)} className="text-muted-foreground hover:text-foreground"><X className="h-4 w-4" /></button>
                    <p className="text-sm font-medium">{formatPrice(p.price * qty)}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-foreground px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">Total</span>
                <span className="font-display text-3xl" data-testid="cart-total">{formatPrice(cartTotal(lines, products))}</span>
              </div>
              <a
                href={whatsappUrl(orderMessage(lines, products))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2.5 border border-foreground bg-primary px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-foreground transition hover:text-accent"
              >
                <WhatsAppGlyph className="h-5 w-5" /> Pedir por WhatsApp
              </a>
              <button onClick={clear} className="mt-3 w-full text-[10px] uppercase tracking-[0.16em] text-muted-foreground hover:text-foreground">Vaciar carrito</button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

export function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button onClick={() => setOpen(true)} aria-label={`Abrir carrito (${count})`} className="relative inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] hover:text-primary">
      <span className="hidden md:inline">Carrito</span>
      <span className="inline-flex h-6 min-w-6 items-center justify-center bg-primary px-1.5 text-[11px] text-primary-foreground">{count}</span>
    </button>
  );
}
