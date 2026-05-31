import { Search, Scale, MessageCircle, Heart } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const steps = [
  { n: "01", icon: Search, t: "Browse Services", d: "Explore 16 curated wedding categories." },
  { n: "02", icon: Scale, t: "Compare Vendors", d: "Review portfolios, pricing and bride reviews." },
  { n: "03", icon: MessageCircle, t: "Contact Instantly", d: "Chat on WhatsApp or send a quick inquiry." },
  { n: "04", icon: Heart, t: "Book Your Dream Wedding", d: "Confirm and let the magic begin." },
];

export function HowItWorks() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader eyebrow="How It Works" title="Four elegant steps to your dream wedding" />
        <div className="mt-16 relative grid md:grid-cols-4 gap-8">
          <div aria-hidden className="hidden md:block absolute top-10 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
          {steps.map((s) => (
            <div key={s.n} className="relative text-center">
              <div className="mx-auto size-20 rounded-full bg-card border border-gold/40 grid place-items-center relative z-10 shadow-soft">
                <s.icon className="size-7 text-primary" />
              </div>
              <p className="mt-4 font-display text-3xl text-gradient-gold">{s.n}</p>
              <h3 className="mt-1 font-display text-xl">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-xs mx-auto">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
