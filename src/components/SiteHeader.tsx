import logo from "@/assets/villa-balloon-logo.jpg.asset.json";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { whatsappUrl } from "@/lib/contact";
import { WhatsAppFooterLink, WhatsAppGlyph } from "@/components/WhatsAppButton";
import { CartButton } from "@/components/CartSheet";

export function SiteHeader() {
  return (
    <>
      <div className="border-b border-foreground/15 bg-accent text-accent-foreground">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] md:px-8">
          <span>Kits completos: cuadros y tomatodos</span>
          <span className="hidden sm:inline">Tu tiempo. Tus manos. Tu obra.</span>
        </div>
      </div>
      <header className="sticky top-0 z-30 border-b border-foreground bg-primary-foreground/95 backdrop-blur">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between px-5 py-3 md:px-8">
          <Link to="/" className="block" aria-label="Villa Balloon, inicio">
            <img src={logo.url} alt="Villa Balloon, Art by Numbers" className="h-12 w-auto md:h-14" />
          </Link>
          <nav className="hidden items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.16em] md:flex" aria-label="Navegación principal">
            <a href="/#tienda" className="underline-offset-8 transition hover:text-primary hover:underline hover:decoration-accent hover:decoration-2">Tienda</a>
            <a href="/#como-funciona" className="underline-offset-8 transition hover:text-primary hover:underline hover:decoration-accent hover:decoration-2">Cómo funciona</a>
            <a href="/#beneficios" className="underline-offset-8 transition hover:text-primary hover:underline hover:decoration-accent hover:decoration-2">Beneficios</a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline-offset-8 transition hover:text-primary hover:underline hover:decoration-accent hover:decoration-2">
              <WhatsAppGlyph className="h-4 w-4" /> WhatsApp
            </a>
            <CartButton />
          </nav>
          <div className="flex items-center gap-5 md:hidden">
            <a href="/#tienda" className="flex items-center gap-2 border-b border-foreground pb-1 text-[11px] font-semibold uppercase tracking-[0.14em]">
              Ver colección <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <CartButton />
          </div>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t-8 border-accent bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[90rem] px-5 py-12 md:px-8 md:py-16">
        <div className="flex items-start justify-between gap-6 border-b border-primary-foreground/25 pb-8">
          <img src={logo.url} alt="Villa Balloon" className="h-20 w-auto" />
          <a href="#top" className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-foreground/70 transition hover:text-accent">
            Volver arriba <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <p className="mt-12 max-w-6xl font-display text-[clamp(3.4rem,8vw,8rem)] leading-[0.86] tracking-[-0.035em]">
          Todos podemos ser <em className="text-accent">artistas.</em>
        </p>
        <WhatsAppFooterLink />
        <div className="mt-14 flex flex-col justify-between gap-5 border-t border-primary-foreground/25 pt-6 text-xs text-primary-foreground/65 md:flex-row md:items-end">
          <p className="max-w-sm">Arte que cualquiera puede realizar. Pinta, desconéctate y sorpréndete.</p>
          <p>© {new Date().getFullYear()} Villa Balloon</p>
        </div>
      </div>
    </footer>
  );
}
