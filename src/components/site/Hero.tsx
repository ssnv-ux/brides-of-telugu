import heroImg from "@/assets/hero-bride.jpg";
import { Search, MessageCircle, Sparkles, Heart, Gem } from "lucide-react";

const WHATSAPP = "https://wa.me/919999999999?text=Hi%20Brides%20of%20Telugu";

export function Hero() {
  return (
    <section className="relative pt-28 md:pt-36 pb-20 md:pb-28 overflow-hidden">
      {/* Decorative blobs */}
      <div aria-hidden className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blush blur-3xl opacity-70" />
      <div aria-hidden className="absolute -bottom-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-gold/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Copy */}
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs tracking-wider uppercase text-primary">
            <Sparkles className="size-3.5 text-gold" /> South India's premier wedding marketplace
          </div>

          <h1 className="mt-6 font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-foreground">
            Everything a <span className="text-gradient-gold">Telugu Bride</span> needs,
            all in one place.
          </h1>

          <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
            Discover trusted makeup artists, jewellery designers, photographers, decorators, planners and more — curated for your dream wedding.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#vendors" className="inline-flex items-center gap-2 rounded-full bg-gradient-luxe text-primary-foreground px-7 py-4 text-sm font-medium shadow-luxe hover:scale-[1.02] transition">
              <Search className="size-4" /> Find Vendors
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/60 backdrop-blur px-7 py-4 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground transition">
              <MessageCircle className="size-4" /> Chat on WhatsApp
            </a>
          </div>

          {/* Stats */}
          <dl className="mt-14 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { v: "500+", l: "Verified Vendors" },
              { v: "10,000+", l: "Happy Brides" },
              { v: "5,000+", l: "Events Managed" },
            ].map((s) => (
              <div key={s.l}>
                <dt className="font-display text-3xl md:text-4xl text-gradient-gold">{s.v}</dt>
                <dd className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Image */}
        <div className="relative animate-scale-in">
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-luxe">
            <img
              src={heroImg}
              alt="Telugu bride in traditional bridal attire with gold temple jewellery"
              width={1600}
              height={1200}
              className="w-full h-full object-cover"
            />
            <div aria-hidden className="absolute inset-0 ring-1 ring-inset ring-white/20" />
          </div>

          {/* Floating cards */}
          <div className="absolute -left-6 top-12 glass rounded-2xl p-4 shadow-soft animate-float hidden md:flex items-center gap-3">
            <div className="size-10 rounded-full bg-gradient-luxe grid place-items-center text-primary-foreground">
              <Gem className="size-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Bridal Jewellery</p>
              <p className="text-sm font-semibold">120+ Designers</p>
            </div>
          </div>
          <div className="absolute -right-4 bottom-16 glass rounded-2xl p-4 shadow-soft animate-float [animation-delay:1.5s] hidden md:flex items-center gap-3">
            <div className="size-10 rounded-full bg-gold/20 grid place-items-center text-primary">
              <Heart className="size-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Rated</p>
              <p className="text-sm font-semibold">4.9 / 5 by brides</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
