import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/contact";

export function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.02h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.37c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.82c0 4.54-3.7 8.22-8.24 8.22Z" />
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 border border-foreground bg-primary px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-foreground shadow-lg transition hover:bg-primary/90 hover:text-accent md:bottom-8 md:right-8"
    >
      <WhatsAppGlyph className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">Escríbenos</span>
      <span className="sr-only">Abrir chat de WhatsApp de Villa Balloon</span>
    </a>
  );
}

export function WhatsAppFooterLink() {
  return (
    <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-primary-foreground/25 pt-8">
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-foreground transition hover:text-accent"
      >
        <WhatsAppGlyph className="h-5 w-5 shrink-0" /> Escríbenos por WhatsApp
      </a>
      <span className="text-[11px] uppercase tracking-[0.16em] text-primary-foreground/60">{WHATSAPP_DISPLAY}</span>
    </div>
  );
}
