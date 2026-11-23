import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { SiteHeader, SiteFooter } from "@/components/SiteHeader";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Villa Balloon — Pintura por números, tomatodos con diamantitos y pinceles" },
      { name: "description", content: "Kits de pintura por números, tomatodos con diamantitos y pinceles profesionales. Relájate, concéntrate y crea tu propia obra de arte." },
      { property: "og:title", content: "Villa Balloon — Todos podemos ser artistas" },
      { property: "og:description", content: "Cuadros y tomatodos para crear: realización, distracción, enfoque y concentración." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const cats = ["Todos", ...Array.from(new Set(products.map((p) => p.category)))];

const benefits = [
  { number: "01", title: "Realización", description: "La satisfacción de crear algo único con tus propias manos." },
  { number: "02", title: "Distracción", description: "Apaga el móvil y deja que el estrés se quede fuera." },
  { number: "03", title: "Enfoque", description: "Un número, un color, un pequeño gesto. Solo existe este momento." },
  { number: "04", title: "Concentración", description: "Entrena tu mente mientras creas algo bello." },
];

const steps = [
  { number: "01", title: "Recibe tu kit", description: "Elige cuadro o tomatodo. Recibirás el diseño numerado y todos los materiales." },
  { number: "02", title: "Sigue los números", description: "Pinta cada color o coloca cada diamantito en su lugar. Avanza a tu ritmo." },
  { number: "03", title: "Disfruta tu obra", description: "Cuelga tu cuadro o usa tu tomatodo y presume: lo hiciste tú." },
];

function Index() {
  const [cat, setCat] = useState("Todos");
  const list = cat === "Todos" ? products : products.filter((p) => p.category === cat);
  const hero = products.slice(8, 10);

  return (
    <div id="top" className="min-h-screen overflow-x-clip">
      <SiteHeader />
      <main>
        <section className="border-b border-foreground">
          <div className="mx-auto grid max-w-[90rem] lg:grid-cols-12">
            <div className="flex flex-col justify-center px-5 py-12 md:px-8 md:py-16 lg:col-span-7 lg:py-20">
              <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] md:text-xs">
                <span className="h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
                Pintura por números · Diamond painting
              </p>
              <h1 className="mt-7 max-w-5xl font-display text-[clamp(4.2rem,9vw,8.8rem)] leading-[0.82] tracking-[-0.045em]">
                Todos podemos<br />ser <em className="text-primary underline decoration-accent decoration-[0.09em] underline-offset-[0.12em]">artistas.</em>
              </h1>
              <div className="mt-9 flex max-w-2xl flex-col gap-7 md:mt-12 md:flex-row md:items-end md:justify-between">
                <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
                  Arte que todos pueden realizar. Elige un cuadro o un tomatodo, sigue los números y descubre la obra que llevas dentro.
                </p>
                <p className="hidden max-w-36 border-l border-foreground/40 pl-4 text-[10px] font-medium uppercase leading-relaxed tracking-[0.15em] md:block">
                  No necesitas saber pintar. Solo empezar.
                </p>
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <a href="#tienda" className="group inline-flex items-center gap-8 border border-foreground bg-foreground px-6 py-4 text-xs font-semibold uppercase tracking-[0.13em] text-background transition hover:border-primary hover:bg-primary">
                  Elige tu kit <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-y-1" />
                </a>
                <a href="#como-funciona" className="group inline-flex items-center gap-2 border-b border-foreground pb-1 text-xs font-semibold uppercase tracking-[0.13em] transition hover:text-primary">
                  Cómo funciona <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            <div className="relative min-h-[34rem] border-t border-foreground bg-secondary px-5 py-10 sm:min-h-[42rem] md:px-8 lg:col-span-5 lg:min-h-full lg:border-l lg:border-t-0">
              <div className="absolute right-5 top-8 h-52 w-52 rotate-6 bg-accent md:right-12" aria-hidden="true" />
              {hero.map((p, i) => (
                <div
                  key={p.id}
                  className={i === 0
                    ? "absolute left-[7%] top-10 z-10 w-[72%] border border-foreground bg-card p-2 md:p-3"
                    : "absolute bottom-8 right-[5%] z-20 w-[43%] -rotate-3 border border-foreground bg-card p-2 md:p-3"}
                >
                  <img src={p.images[0]} alt={p.name} className="aspect-[4/5] w-full object-cover" />
                  <p className="flex items-center justify-between gap-2 px-1 pb-1 pt-2 text-[9px] font-semibold uppercase tracking-[0.12em]">
                    <span>{i === 0 ? "Tu próxima obra" : "Hecha por ti"}</span><span>0{i + 1}</span>
                  </p>
                </div>
              ))}
              <p className="absolute bottom-8 left-5 max-w-28 border-t border-foreground pt-2 text-[9px] font-semibold uppercase leading-relaxed tracking-[0.15em] md:left-8">
                Pinta. Respira. Crea.
              </p>
            </div>
          </div>
        </section>

        <section className="overflow-hidden border-b border-foreground bg-accent py-4 text-accent-foreground" aria-label="Beneficios de pintar">
          <div className="flex w-max animate-[marquee_30s_linear_infinite] gap-10 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.16em]">
            {Array.from({ length: 4 }).flatMap((_, k) =>
              ["Realización", "✳", "Distracción", "✳", "Enfoque", "✳", "Concentración", "✳"].map((word, i) => <span key={`${k}-${i}`}>{word}</span>),
            )}
          </div>
        </section>

        <section id="tienda" className="mx-auto max-w-[90rem] scroll-mt-24 px-5 py-16 md:px-8 md:py-24">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">(01) La colección</p>
              <h2 className="mt-4 max-w-4xl font-display text-5xl leading-[0.9] tracking-[-0.03em] md:text-7xl">Encuentra la obra<br />que te <em>encuentre.</em></h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground lg:col-span-4 lg:justify-self-end">
              Cuadros para pintar, tomatodos para decorar con diamantitos y pinceles profesionales para los detalles. Elige por instinto; del resto se encargan los números.
            </p>
          </div>

          <div className="mt-12 flex overflow-x-auto border-y border-foreground" aria-label="Filtrar por categoría">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                aria-pressed={cat === c}
                className={`shrink-0 whitespace-nowrap border-r border-foreground px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition ${cat === c ? "bg-primary text-primary-foreground" : "bg-transparent hover:bg-secondary"}`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-6 md:gap-y-14 lg:grid-cols-3">
            {list.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </section>

        <section id="beneficios" className="scroll-mt-24 bg-primary py-16 text-primary-foreground md:py-24">
          <div className="mx-auto max-w-[90rem] px-5 md:px-8">
            <div className="grid gap-7 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">(02) El arte de hacer una pausa</p>
                <h2 className="mt-5 max-w-4xl font-display text-5xl leading-[0.9] tracking-[-0.03em] md:text-7xl">No vendemos solo kits.<br /><em className="text-accent">Vendemos momentos.</em></h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/70 lg:col-span-4">Un pequeño ritual para volver a ti, lejos del ruido y las pantallas.</p>
            </div>
            <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <article key={benefit.number} className="border-t border-primary-foreground/35 py-8 md:odd:pr-8 md:even:pl-8 lg:min-h-72 lg:border-r lg:px-7 lg:odd:pl-0 lg:last:border-r-0 lg:last:pr-0">
                  <p className="text-xs font-medium tracking-[0.15em] text-accent">{benefit.number}</p>
                  <h3 className="mt-12 font-display text-4xl">{benefit.title}</h3>
                  <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/70">{benefit.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="como-funciona" className="mx-auto grid max-w-[90rem] scroll-mt-24 gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">(03) Del primer número a tu obra</p>
            <h2 className="mt-5 max-w-md font-display text-5xl leading-[0.9] tracking-[-0.03em] md:text-7xl">Así de simple.<br /><em>Así de tuyo.</em></h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">Nosotros preparamos el camino. Tú le das color, a tu ritmo y a tu manera.</p>
          </div>
          <div className="lg:col-span-7">
            {steps.map((step) => (
              <article key={step.number} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-foreground py-7 last:border-b md:grid-cols-[6rem_1fr] md:py-9">
                <p className="font-display text-4xl italic text-primary md:text-5xl">{step.number}</p>
                <div>
                  <h3 className="font-display text-3xl md:text-4xl">{step.title}</h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
