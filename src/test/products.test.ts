import { describe, expect, it } from "vitest";
import { products } from "@/lib/products";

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
    expect(pinceles[0].id).toBe("pinceles-profesionales");
    expect(pinceles[0].category).toBe("Pinceles");
    expect(pinceles[0].name).toBe("Pinceles Profesionales");
    expect(pinceles[0].price).toBe(25);
    expect(pinceles[0].images).toHaveLength(1);
  });
});
