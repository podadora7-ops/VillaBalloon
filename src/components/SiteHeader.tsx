import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export function SiteHeader() {
  return (
    <>
      <div className="border-b border-foreground/15 bg-accent text-accent-foreground">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] md:px-8">
          <span>Todo incluido: lienzo, pinturas y pinceles</span>
          <span className="hidden sm:inline">Tu tiempo. Tus manos. Tu obra.</span>
        </div>
      </div>
      <header className="sticky top-0 z-30 border-b border-foreground bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between px-5 py-3 md:px-8">
          <Link to="/" className="flex items-start gap-1 font-display text-3xl leading-none tracking-[-0.03em] md:text-4xl" aria-label="Villa Balloon, inicio">
            Villa Balloon<span className="mt-0.5 font-sans text-sm text-primary" aria-hidden="true">✳</span>
          </Link>
          <nav className="hidden items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.16em] md:flex" aria-label="Navegación principal">
            <a href="/#tienda" className="underline-offset-8 transition hover:text-primary hover:underline hover:decoration-accent hover:decoration-2">Tienda</a>
            <a href="/#como-funciona" className="underline-offset-8 transition hover:text-primary hover:underline hover:decoration-accent hover:decoration-2">Cómo funciona</a>
            <a href="/#beneficios" className="underline-offset-8 transition hover:text-primary hover:underline hover:decoration-accent hover:decoration-2">Beneficios</a>
          </nav>
          <a href="/#tienda" className="flex items-center gap-2 border-b border-foreground pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] md:hidden">
            Ver colección <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t-8 border-accent bg-foreground text-background">
      <div className="mx-auto max-w-[90rem] px-5 py-12 md:px-8 md:py-16">
        <div className="flex items-start justify-between gap-6 border-b border-background/25 pb-8">
          <p className="font-display text-3xl">Villa Balloon</p>
          <a href="#top" className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-background/70 transition hover:text-accent">
            Volver arriba <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <p className="mt-12 max-w-6xl font-display text-[clamp(3.4rem,8vw,8rem)] leading-[0.86] tracking-[-0.035em]">
          Todos podemos ser <em className="text-accent">artistas.</em>
        </p>
        <div className="mt-14 flex flex-col justify-between gap-5 border-t border-background/25 pt-6 text-xs text-background/65 md:flex-row md:items-end">
          <p className="max-w-sm">Arte que cualquiera puede realizar. Pinta, desconéctate y sorpréndete.</p>
          <p>© {new Date().getFullYear()} Villa Balloon</p>
        </div>
      </div>
    </footer>
  );
}
