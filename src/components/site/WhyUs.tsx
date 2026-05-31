import { ShieldCheck, Star, Crown, CalendarCheck, LayoutGrid, Headset } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const items = [
  { icon: ShieldCheck, t: "Verified Vendors", d: "Every professional is personally vetted and background-checked." },
  { icon: Star, t: "Trusted Reviews", d: "Real reviews from real brides who've walked the aisle with us." },
  { icon: Crown, t: "Premium Services", d: "Only the finest wedding craftsmanship and luxury experiences." },
  { icon: CalendarCheck, t: "Easy Booking", d: "Compare, chat and confirm — all in a few elegant clicks." },
  { icon: LayoutGrid, t: "One-Stop Platform", d: "Sixteen wedding categories under a single curated roof." },
  { icon: Headset, t: "Dedicated Support", d: "A personal concierge from your first inquiry to vidaai." },
];

export function WhyUs() {
  return (
    <section className="py-24 md:py-32 bg-gradient-soft">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Why Brides Choose Us"
          title="A wedding experience worthy of you"
        />
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((i) => (
            <div key={i.t} className="rounded-3xl glass p-8 hover:shadow-luxe transition-all duration-500 hover:-translate-y-1">
              <div className="size-14 rounded-2xl bg-gradient-luxe grid place-items-center text-primary-foreground shadow-soft">
                <i.icon className="size-6" />
              </div>
              <h3 className="mt-6 font-display text-xl">{i.t}</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">{i.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
