import { formatPrice, type Product } from "@/lib/products";

export type CartLine = { id: string; qty: number };

const kindLabel: Record<Product["kind"], string> = {
  paint: "Cuadro",
  diamond: "Tomatodo",
  bag: "Bolso",
  brushes: "Pinceles",
};

export function resolveLines(lines: CartLine[], catalog: Product[]) {
  return lines
    .map((l) => ({ product: catalog.find((p) => p.id === l.id), qty: l.qty }))
    .filter((l): l is { product: Product; qty: number } => !!l.product && l.qty > 0);
}

export function cartTotal(lines: CartLine[], catalog: Product[]) {
  return resolveLines(lines, catalog).reduce((s, l) => s + l.product.price * l.qty, 0);
}

export function orderMessage(lines: CartLine[], catalog: Product[]) {
  const items = resolveLines(lines, catalog).map((l) => {
    const label = l.product.kind === "brushes" ? l.product.name : `${l.product.name} (${kindLabel[l.product.kind]})`;
    return `• ${l.qty} × ${label} — ${formatPrice(l.product.price * l.qty)}`;
  });
  return ["Hola, quiero hacer este pedido en Villa Balloon:", ...items, `Total: ${formatPrice(cartTotal(lines, catalog))}`].join("\n");
}
