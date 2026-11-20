import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Brush, Heart, Focus, Sparkles, Package, Palette, Frame } from "lucide-react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { SiteHeader, SiteFooter } from "@/components/SiteHeader";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Villa Balloon — Pinta por números | Todos podemos ser artistas" },
      { name: "description", content: "Kits de pintura por números con todo incluido. Relájate, concéntrate y crea tu propia obra de arte." },
      { property: "og:title", content: "Villa Balloon — Todos podemos ser artistas" },
      { property: "og:description", content: "Kits de pintura por números: realización, distracción, enfoque y concentración." },
    ],
  }),
  component: Index,
});

const cats = ["Todos", ...Array.from(new Set(products.map((p) => p.category)))];

function Index() {
  const [cat, setCat] = useState("Todos");
  const list = cat === "Todos" ? products : products.filter((p) => p.category === cat);
  const hero = products.slice(8, 12);
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
        <div>
          <p className="mb-4 inline-block rounded-full bg-accent px-4 py-1 text-sm font-medium">Pinta por números · Kits completos</p>
          <h1 className="text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl">
            Todos podemos ser <em className="font-medium text-primary">artistas</em>.
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            Vendemos arte que todos pueden realizar. Sin experiencia, sin presión: sigue los números y descubre la obra que llevas dentro.
          </p>
          <div className="mt-8 flex gap-3">
            <a href="#tienda" className="rounded-full bg-primary px-7 py-3.5 font-medium text-primary-foreground transition hover:opacity-90">Elige tu cuadro</a>
            <a href="#como-funciona" className="rounded-full border border-foreground px-7 py-3.5 font-medium transition hover:bg-foreground hover:text-background">Cómo funciona</a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {hero.map((p, i) => (
            <img key={p.id} src={p.images[0]} alt={p.name} className={`aspect-square w-full rounded-2xl object-cover shadow-xl ${i % 2 ? "translate-y-8" : ""}`} />
          ))}
        </div>
      </section>

      <section className="overflow-hidden border-y bg-primary py-5 text-primary-foreground">
        <div className="flex animate-[marquee_30s_linear_infinite] gap-12 whitespace-nowrap font-display text-2xl font-extrabold">
          {Array.from({ length: 4 }).flatMap((_, k) =>
            ["REALIZACIÓN", "✦", "DISTRACCIÓN", "✦", "ENFOQUE", "✦", "CONCENTRACIÓN", "✦"].map((w, i) => <span key={`${k}-${i}`}>{w}</span>),
          )}
        </div>
      </section>

      <section id="tienda" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-4xl font-extrabold md:text-5xl">Nuestros cuadros</h2>
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-2 text-sm transition ${cat === c ? "border-foreground bg-foreground text-background" : "hover:border-foreground"}`}>{c}</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section id="beneficios" className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="max-w-2xl text-4xl font-extrabold md:text-5xl">No vendemos cuadros. Vendemos momentos.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {[
              [Sparkles, "Realización", "La satisfacción de colgar en tu pared algo que hiciste tú."],
              [Heart, "Distracción", "Apaga el móvil y deja que el estrés se quede fuera."],
              [Focus, "Enfoque", "Un número, un color, una pincelada. Solo existe este momento."],
              [Brush, "Concentración", "Entrena tu mente mientras creas algo bello."],
            ].map(([Icon, t, d]) => {
              const I = Icon as typeof Heart;
              return (
                <div key={t as string} className="rounded-2xl bg-card p-7">
                  <I className="h-8 w-8 text-primary" />
                  <h3 className="mt-5 text-2xl font-extrabold">{t as string}</h3>
                  <p className="mt-2 text-muted-foreground">{d as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="como-funciona" className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="text-center text-4xl font-extrabold md:text-5xl">Así de fácil</h2>
        <div className="mt-12 grid gap-10 text-center md:grid-cols-3">
          {[
            [Package, "1. Recibe tu kit", "Lienzo numerado, pinturas acrílicas y pinceles. Todo listo."],
            [Palette, "2. Pinta por números", "Cada número corresponde a un color. Rellena, relájate, disfruta."],
            [Frame, "3. Cuelga tu obra", "Firma tu cuadro y presume: lo hiciste tú."],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof Heart;
            return (
              <div key={t as string}>
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent"><I className="h-9 w-9" /></div>
                <h3 className="mt-5 text-2xl font-extrabold">{t as string}</h3>
                <p className="mx-auto mt-2 max-w-xs text-muted-foreground">{d as string}</p>
              </div>
            );
          })}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
