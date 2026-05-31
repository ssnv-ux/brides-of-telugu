import { MessageCircle, MapPin, Star } from "lucide-react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import { SectionHeader } from "./SectionHeader";

const WHATSAPP = "https://wa.me/919999999999?text=Hi%2C%20I%27m%20interested%20in%20";

const vendors = [
  { img: g5, name: "Anjali Bridal Studio", category: "Bridal Makeup", location: "Hyderabad", rating: 4.9, price: "₹25,000" },
  { img: g4, name: "Lakshmi Jewellers", category: "Bridal Jewellery", location: "Vijayawada", rating: 5.0, price: "₹80,000" },
  { img: g3, name: "Eternal Frames", category: "Wedding Photography", location: "Hyderabad", rating: 4.8, price: "₹1,50,000" },
  { img: g1, name: "Marigold Decorators", category: "Mandap Decoration", location: "Visakhapatnam", rating: 4.9, price: "₹2,00,000" },
  { img: g2, name: "Henna by Priya", category: "Mehendi Artist", location: "Hyderabad", rating: 4.9, price: "₹8,000" },
  { img: g6, name: "Royal Celebrations", category: "Event Management", location: "Hyderabad", rating: 4.7, price: "₹5,00,000" },
];

const filters = ["All", "Hyderabad", "Vijayawada", "Visakhapatnam", "Under ₹50K", "Premium", "Top Rated"];

export function Vendors() {
  return (
    <section id="vendors" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Featured Vendors"
          title="Hand-picked wedding professionals"
          desc="Every vendor is personally verified for quality, reliability and craftsmanship."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {filters.map((f, i) => (
            <button
              key={f}
              className={`px-5 py-2 rounded-full text-sm font-medium border transition ${
                i === 0
                  ? "bg-gradient-luxe text-primary-foreground border-transparent shadow-soft"
                  : "border-border bg-card hover:border-primary hover:text-primary"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {vendors.map((v) => (
            <article key={v.name} className="group rounded-3xl bg-card border border-border/60 overflow-hidden hover:shadow-luxe hover:-translate-y-1 transition-all duration-500">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={v.img}
                  alt={v.name}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs uppercase tracking-wider text-primary font-medium">{v.category}</p>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="size-4 fill-gold text-gold" />
                    <span className="font-medium">{v.rating}</span>
                  </div>
                </div>
                <h3 className="mt-2 font-display text-xl">{v.name}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5" /> {v.location}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Starting at</p>
                    <p className="font-display text-lg text-primary">{v.price}</p>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={WHATSAPP + encodeURIComponent(v.name)}
                      target="_blank"
                      rel="noopener"
                      className="size-10 grid place-items-center rounded-full bg-gradient-luxe text-primary-foreground hover:opacity-90 transition"
                      aria-label="WhatsApp"
                    >
                      <MessageCircle className="size-4" />
                    </a>
                    <button className="rounded-full border border-primary/30 px-4 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground transition">
                      View
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
