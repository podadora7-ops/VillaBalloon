import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";

export function SiteHeader() {
  return (
    <>
      <div className="bg-foreground py-2 text-center text-xs font-medium tracking-wide text-background">
        Envío gratis en pedidos desde $60 · Todo incluido: lienzo, pinturas y pinceles
      </div>
      <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link to="/" className="font-display text-2xl font-extrabold tracking-tight">
            Villa<span className="text-primary">Balloon</span>
          </Link>
          <nav className="hidden gap-8 text-sm font-medium md:flex">
            <a href="/#tienda" className="hover:text-primary">Tienda</a>
            <a href="/#como-funciona" className="hover:text-primary">Cómo funciona</a>
            <a href="/#beneficios" className="hover:text-primary">Beneficios</a>
          </nav>
          <ShoppingBag className="h-5 w-5" />
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-5 py-14">
        <p className="font-display text-4xl font-extrabold">TODOS PODEMOS SER ARTISTAS.</p>
        <p className="mt-3 max-w-md text-background/70">Arte que cualquiera puede realizar. Pinta, desconéctate y sorpréndete.</p>
        <p className="mt-10 text-xs text-background/50">© {new Date().getFullYear()} Villa Balloon</p>
      </div>
    </footer>
  );
}
