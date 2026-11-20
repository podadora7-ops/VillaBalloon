import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check } from "lucide-react";
import { products, formatPrice, sizes } from "@/lib/products";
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
          { title: `${loaderData.name} — Kit de pintura por números | Villa Balloon` },
          { name: "description", content: `Pinta "${loaderData.name}" tú mismo. Kit completo con lienzo, pinturas y pinceles.` },
          { property: "og:title", content: `${loaderData.name} — Villa Balloon` },
          { property: "og:description", content: "Todos podemos ser artistas." },
        ]
      : [{ title: "Cuadro no encontrado" }, { name: "robots", content: "noindex" }],
  }),
  component: ProductPage,
});

function ProductPage() {
  const p = Route.useLoaderData();
  const [img, setImg] = useState(0);
  const [size, setSize] = useState(0);
  const price = p.price + sizes[size]!.add;
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-12 md:grid-cols-2">
        <div>
          <img key={img} src={p.images[img]} alt={p.name} className="aspect-square w-full rounded-2xl bg-card object-cover" />
          {p.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {p.images.map((src, i) => (
                <button key={src} onClick={() => setImg(i)} className={`h-20 w-20 overflow-hidden rounded-xl border-2 ${i === img ? "border-primary" : "border-transparent"}`}>
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary">← Volver a la tienda</Link>
          <p className="mt-6 text-sm font-medium uppercase tracking-widest text-primary">{p.category} · {p.level}</p>
          <h1 className="mt-2 text-5xl font-extrabold leading-tight">{p.name}</h1>
          <p className="mt-4 text-3xl font-bold">{formatPrice(price)}</p>
          <p className="mt-8 text-lg font-bold">Elige el tamaño de tu lienzo</p>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {sizes.map((s, i) => (
              <button
                key={s.label}
                onClick={() => setSize(i)}
                aria-pressed={i === size}
                className={`rounded-2xl border-2 px-3 py-4 text-center transition ${
                  i === size ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"
                }`}
              >
                <span className="block text-sm font-bold leading-tight">{s.label}</span>
                <span className={`mt-1 block text-xs font-medium ${i === size ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                  {formatPrice(p.price + s.add)}
                </span>
              </button>
            ))}
          </div>
          <ul className="mt-10 space-y-3">
            {["Lienzo pre-impreso con números", "Pinturas acrílicas numeradas", "Set de 3 pinceles", "Imagen de referencia", "Ideal para principiantes"].map((t) => (
              <li key={t} className="flex items-center gap-3"><Check className="h-5 w-5 text-primary" />{t}</li>
            ))}
          </ul>
          <p className="mt-8 rounded-2xl bg-secondary p-6 text-muted-foreground">
            Un par de horas para ti. Sin pantallas, sin prisas: solo tú, los colores y tu concentración. Al final, una obra hecha con tus propias manos.
          </p>
        </div>
      </div>
      <section className="mx-auto max-w-7xl px-5">
        <h2 className="mb-8 text-3xl font-extrabold">También te puede gustar</h2>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {products.filter((x) => x.id !== p.id).slice(0, 4).map((x) => <ProductCard key={x.id} p={x} />)}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
