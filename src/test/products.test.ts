import { describe, expect, it } from "vitest";
import { formatPrice, products } from "@/lib/products";

describe("Precios del catálogo", () => {
  it("vende todos los cuadros a 39 soles", () => {
    const cuadros = products.filter((product) => product.kind === "paint");
    expect(cuadros.length).toBeGreaterThan(0);
    for (const product of cuadros) expect(product.price).toBe(39);
  });

  it("vende todos los tomatodos a 29 soles", () => {
    const tomatodos = products.filter((product) => product.kind === "diamond");
    expect(tomatodos.length).toBeGreaterThan(0);
    for (const product of tomatodos) expect(product.price).toBe(29);
  });

  it("vende todos los bolsos a 25 soles", () => {
    const bolsos = products.filter((product) => product.kind === "bag");
    expect(bolsos.length).toBeGreaterThan(0);
    for (const product of bolsos) expect(product.price).toBe(25);
  });

  it("muestra los precios en soles", () => {
    expect(formatPrice(39)).toBe("S/ 39.00");
  });
});

describe("Catálogo de tomatodos", () => {
  it("incluye los nueve tomatodos como productos de diamantitos", () => {
    const tomatodos = products.filter((product) => product.kind === "diamond");

    expect(tomatodos).toHaveLength(9);
    expect(tomatodos.map((product) => product.id)).toEqual([
      "huevos-de-pascua",
      "escamas-de-sirena",
      "noche-estrellada",
      "conchas-de-verano",
      "frutas-tropicales",
      "bulldog-de-colores",
      "unicornio-arcoiris",
      "triangulos-de-colores",
      "rostro-de-colores",
    ]);
    for (const product of tomatodos) {
      expect(product.category).toBe("Tomatodos");
      expect(product.images.length).toBeGreaterThan(0);
    }
  });

  it("incluye los cinco bolsos de diamantitos", () => {
    const bolsos = products.filter((product) => product.kind === "bag");
    expect(bolsos).toHaveLength(5);
    for (const product of bolsos) expect(product.category).toBe("Bolsos");
  });

  it("mantiene identificadores únicos en todo el catálogo", () => {
    expect(new Set(products.map((product) => product.id)).size).toBe(products.length);
  });

  it("incluye el set de pinceles profesionales en su propia categoría", () => {
    const pinceles = products.filter((product) => product.kind === "brushes");

    expect(pinceles).toHaveLength(1);
    const [set] = pinceles;
    if (!set) throw new Error("falta el set de pinceles en el catálogo");
    expect(set.id).toBe("pinceles-profesionales");
    expect(set.category).toBe("Pinceles");
    expect(set.name).toBe("Pinceles Profesionales");
    expect(set.price).toBe(25);
    expect(set.images).toHaveLength(1);
  });
});

import { cartTotal, orderMessage } from "@/lib/cart";

describe("Pedido por WhatsApp", () => {
  const lines = [
    { id: "perro-de-colores", qty: 2 },
    { id: "pinceles-profesionales", qty: 1 },
  ];
  it("suma precio por cantidad", () => {
    expect(cartTotal(lines, products)).toBe(2 * 39 + 25);
  });
  it("arma el mensaje con cada producto y el total", () => {
    const msg = orderMessage(lines, products);
    expect(msg.startsWith("Hola, quiero hacer este pedido en Villa Balloon:")).toBe(true);
    expect(msg).toContain("2 × Perro de Colores (Cuadro) — S/ 78.00");
    expect(msg).toContain("1 × Pinceles Profesionales — S/ 25.00");
    expect(msg).toContain("Total: S/ 103.00");
  });
});
