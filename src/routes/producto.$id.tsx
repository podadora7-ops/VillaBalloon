import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check, Minus, Plus } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { products, formatPrice } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { SiteHeader, SiteFooter } from "@/components/SiteHeader";

export const Route = createFileRoute("/producto/$id")({
  loader: ({ params }) => {
    const p = products.find((x) => x.id === params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — ${loaderData.kind === "bag" ? "Bolso con diamantitos" : loaderData.kind === "diamond" ? "Tomatodo con diamantitos" : loaderData.kind === "brushes" ? "Set de 6 pinceles" : "Kit de pintura por números"} | Villa Balloon` },
          { name: "description", content: loaderData.kind === "bag" ? `Decora "${loaderData.name}" con diamantitos. Kit completo con bolso de tela, diamantitos y herramientas de aplicación.` : loaderData.kind === "diamond" ? `Decora "${loaderData.name}" con diamantitos. Kit completo con tomatodo, diamantitos y herramientas de aplicación.` : loaderData.kind === "brushes" ? "Set de 6 pinceles profesionales de nailon: 4 de punta redonda y 2 de punta plana, para lienzo, papel y pintura por números." : `Pinta "${loaderData.name}" tú mismo. Kit completo con lienzo, pinturas y pinceles.` },
          { property: "og:title", content: `${loaderData.name} — Villa Balloon` },
          { property: "og:description", content: loaderData.kind === "bag" ? "Crea un bolso único, diamantito a diamantito." : loaderData.kind === "diamond" ? "Crea un tomatodo único, diamantito a diamantito." : loaderData.kind === "brushes" ? "Seis pinceles de nailon para tus cuadros, tomatodos y manualidades." : "Todos podemos ser artistas." },
          { property: "og:type", content: "product" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Producto no encontrado" }, { name: "robots", content: "noindex" }],
  }),
  component: ProductPage,
});

function ProductPage() {
  const p = Route.useLoaderData();
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const cart = useCart();
  const isDiamond = p.kind === "diamond";
  const isBag = p.kind === "bag";
  const isBrushes = p.kind === "brushes";
  const kitItems = isBrushes
    ? ["4 pinceles de punta redonda: #2, #4, #6 y #10", "2 pinceles de punta plana: #4 y #8", "Cerdas de nailon suave que mantienen su forma", "Mangos ligeros con acabado metálico", "Para lienzo, papel, miniaturas, cerámica y manualidades"]
    : isBag
    ? ["Bolso de tela con diseño numerado", "Diamantitos de colores", "Lápiz aplicador", "Bandeja organizadora", "Cera adhesiva"]
    : isDiamond
    ? ["Tomatodo con diseño numerado", "Diamantitos de colores", "Lápiz aplicador", "Bandeja organizadora", "Cera adhesiva"]
    : ["Lienzo pre-impreso con números", "Pinturas acrílicas numeradas", "Set de 3 pinceles", "Imagen de referencia", "Ideal para principiantes"];
  return (
    <div id="top" className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-[90rem] px-5 py-8 md:px-8 md:py-12">
        <Link to="/" className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground transition hover:text-primary">
          <ArrowLeft className="h-3.5 w-3.5" /> Volver a la colección
        </Link>
        <div className="mt-8 grid gap-10 md:grid-cols-12 lg:gap-14">
          <div className="md:col-span-7">
            <div className="border border-foreground/25 bg-card p-2 md:p-3">
              <img key={img} src={p.images[img]} alt={p.name} className={`aspect-square w-full ${isDiamond ? "object-contain" : "object-cover"}`} />
            </div>
            {p.images.length > 1 && (
              <div className="mt-4 flex gap-3" aria-label="Imágenes del producto">
                {p.images.map((src, i) => (
                  <button key={src} onClick={() => setImg(i)} aria-label={`Ver imagen ${i + 1}`} aria-pressed={i === img} className={`h-20 w-20 overflow-hidden border-2 transition md:h-24 md:w-24 ${i === img ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"}`}>
                    <img src={src} alt="" className={`h-full w-full ${isDiamond ? "object-contain" : "object-cover"}`} />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="md:col-span-5 md:pt-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">{p.category} · {p.level}</p>
            <h1 className="mt-4 font-display text-6xl leading-[0.88] tracking-[-0.035em] xl:text-7xl">{p.name}</h1>
            <p className="mt-7 border-b border-foreground pb-7 text-2xl font-medium">{formatPrice(p.price)}</p>

            <div className="mt-7 flex gap-3">
              <div className="inline-flex items-center border border-foreground">
                <button aria-label="Menos" onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-3 hover:bg-secondary"><Minus className="h-4 w-4" /></button>
                <span className="w-10 text-center text-sm font-medium" aria-label="Cantidad">{qty}</span>
                <button aria-label="Más" onClick={() => setQty((q) => q + 1)} className="px-3 py-3 hover:bg-secondary"><Plus className="h-4 w-4" /></button>
              </div>
              <button onClick={() => { cart.add(p.id, qty); setQty(1); cart.setOpen(true); }} className="flex-1 border border-foreground bg-primary px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-foreground transition hover:text-accent">
                Añadir al carrito
              </button>
            </div>

            <section className="mt-8" aria-labelledby="kit-title">
              <h2 id="kit-title" className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em]">{isBrushes ? "Qué incluye el set" : "Dentro del kit"}</h2>
              <ul className="mt-4 border-y border-foreground/30">
                {kitItems.map((t) => (
                  <li key={t} className="flex items-center gap-3 border-b border-foreground/20 py-3 text-sm last:border-b-0"><Check className="h-4 w-4 shrink-0 text-primary" />{t}</li>
                ))}
              </ul>
            </section>

            <aside className="mt-8 border-l-4 border-primary bg-secondary p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">Un momento para ti</p>
              <p className="mt-3 font-display text-2xl leading-tight">Sin pantallas. Sin prisas.<br /><em>Solo tú y los colores.</em></p>
              <p className="mt-4 text-sm leading-relaxed text-secondary-foreground/75">{isBrushes ? "Herramientas que se quedan contigo: para este cuadro, para tus tomatodos y para todo lo que quieras pintar después." : isBag ? "Al final, un bolso único, decorado por ti y listo para acompañarte a todas partes." : isDiamond ? "Al final, un tomatodo único, decorado por ti y listo para acompañarte todos los días." : "Al final, una obra hecha con tus propias manos y muchas horas de calma."}</p>
            </aside>
          </div>
        </div>

        <section className="mt-20 border-t border-foreground pt-10 md:mt-28">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">Sigue explorando</p>
          <h2 className="mb-9 mt-3 font-display text-4xl leading-none md:text-5xl">También te puede gustar</h2>
          <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-6 lg:grid-cols-4">
            {(() => {
              const sameKind = products.filter((x) => x.id !== p.id && x.kind === p.kind);
              const others = products.filter((x) => x.id !== p.id && x.kind !== p.kind);
              return [...sameKind, ...others].slice(0, 4).map((x) => <ProductCard key={x.id} p={x} />);
            })()}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
