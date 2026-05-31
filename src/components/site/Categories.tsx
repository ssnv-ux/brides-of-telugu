import {
  Sparkles, Gem, Camera, Video, CalendarDays, ClipboardList,
  Flower2, PartyPopper, UtensilsCrossed, Scissors, Mail, Shirt,
  User, Plane, Flower, Music,
} from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const categories = [
  { icon: Sparkles, title: "Bridal Makeup", desc: "Award-winning artists for every look" },
  { icon: Gem, title: "Bridal Jewellery", desc: "Heirloom temple & diamond sets" },
  { icon: Camera, title: "Wedding Photography", desc: "Cinematic storytellers" },
  { icon: Video, title: "Videography", desc: "Films that relive every moment" },
  { icon: CalendarDays, title: "Event Management", desc: "Seamless multi-day execution" },
  { icon: ClipboardList, title: "Wedding Planning", desc: "End-to-end concierge planning" },
  { icon: Flower2, title: "Mehendi Artists", desc: "Intricate bridal & guest designs" },
  { icon: PartyPopper, title: "Decorators", desc: "Mandap, stage & floral artistry" },
  { icon: UtensilsCrossed, title: "Caterers", desc: "Authentic Telugu & global cuisine" },
  { icon: Scissors, title: "Fashion Designers", desc: "Custom bridal couture" },
  { icon: Mail, title: "Wedding Invitations", desc: "Bespoke print & digital" },
  { icon: Shirt, title: "Bridal Wear", desc: "Lehengas, sarees, kanjivaram" },
  { icon: User, title: "Groom Styling", desc: "Sherwanis, suits & grooming" },
  { icon: Plane, title: "Destination Weddings", desc: "Curated venues worldwide" },
  { icon: Flower, title: "Flower Decoration", desc: "Roses, jasmine, marigold" },
  { icon: Music, title: "Music & Entertainment", desc: "DJs, bands & dance crews" },
];

export function Categories() {
  return (
    <section id="categories" className="py-24 md:py-32 bg-gradient-soft">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Curated Services"
          title="Every wedding service, beautifully covered"
          desc="From the first sangeet to the grand finale — discover trusted professionals across 16 wedding categories."
        />

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {categories.map((c, i) => (
            <a
              key={c.title}
              href="#vendors"
              className="group relative rounded-2xl bg-card p-6 border border-border/60 hover:border-gold/60 hover:shadow-luxe transition-all duration-500 hover:-translate-y-1"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <div className="size-12 rounded-xl bg-blush grid place-items-center text-primary group-hover:bg-gradient-luxe group-hover:text-primary-foreground transition-colors">
                <c.icon className="size-6" />
              </div>
              <h3 className="mt-5 font-display text-lg text-foreground">{c.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
              <span className="mt-4 inline-flex text-xs font-medium tracking-wider uppercase text-primary group-hover:text-gold transition">
                View Vendors →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
