import { Search, MessageCircle, Mail } from "lucide-react";
import heroImg from "@/assets/hero-bride.jpg";

const WHATSAPP = "https://wa.me/919999999999?text=Hi%20Brides%20of%20Telugu";

export function FinalCTA() {
  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div aria-hidden className="absolute inset-0">
        <img src={heroImg} alt="" className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-br from-blush via-background/90 to-blush" />
      </div>
      <div className="relative mx-auto max-w-4xl text-center px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-primary font-medium">Begin Your Journey</p>
        <div className="gold-divider mt-4" />
        <h2 className="mt-6 font-display text-5xl md:text-6xl lg:text-7xl leading-tight">
          Start planning your <span className="text-gradient-gold">dream wedding</span> today
        </h2>
        <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
          From mandap to muhurtham — every detail, perfectly curated. Our concierge is one message away.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href="#vendors" className="inline-flex items-center gap-2 rounded-full bg-gradient-luxe text-primary-foreground px-7 py-4 text-sm font-medium shadow-luxe hover:scale-[1.02] transition">
            <Search className="size-4" /> Find Vendors
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/70 backdrop-blur px-7 py-4 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground transition">
            <MessageCircle className="size-4" /> WhatsApp Now
          </a>
          <a href="mailto:hello@bridesoftelugu.com" className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/70 backdrop-blur px-7 py-4 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground transition">
            <Mail className="size-4" /> Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
