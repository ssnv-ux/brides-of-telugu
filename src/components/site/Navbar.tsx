import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";

const links = [
  { href: "#categories", label: "Services" },
  { href: "#vendors", label: "Vendors" },
  { href: "#gallery", label: "Inspiration" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

const WHATSAPP = "https://wa.me/919999999999?text=Hi%20Brides%20of%20Telugu%2C%20I%27d%20like%20to%20plan%20my%20wedding";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 glass">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-20 flex items-center justify-between">
        <a href="#" className="flex flex-col leading-none">
          <span className="font-display text-xl md:text-2xl font-semibold text-primary">Brides of Telugu</span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mt-0.5">Luxury Wedding Marketplace</span>
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href={WHATSAPP} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-gradient-luxe text-primary-foreground px-5 py-2.5 text-sm font-medium shadow-soft hover:opacity-95 transition">
            <MessageCircle className="size-4" /> WhatsApp
          </a>
        </div>

        <button className="lg:hidden p-2" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur px-6 py-6 space-y-4 animate-fade-in">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block text-base font-medium text-foreground/90">
              {l.label}
            </a>
          ))}
          <a href={WHATSAPP} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-gradient-luxe text-primary-foreground px-5 py-2.5 text-sm font-medium">
            <MessageCircle className="size-4" /> Chat on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
