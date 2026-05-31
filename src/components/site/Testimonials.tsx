import { Star, Quote } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const reviews = [
  {
    name: "Sruthi Reddy",
    date: "February 2025",
    text: "Brides of Telugu made our wedding planning effortless. From the makeup artist to the mandap decorator — every vendor was exceptional.",
    rating: 5,
    initial: "S",
  },
  {
    name: "Anusha Naidu",
    date: "December 2024",
    text: "As an NRI bride, I needed a trusted partner in Hyderabad. The team curated the most beautiful vendors and handled everything remotely.",
    rating: 5,
    initial: "A",
  },
  {
    name: "Divya Sharma",
    date: "November 2024",
    text: "Luxurious, organised and warm. Our 3-day wedding was nothing short of a fairytale. Thank you for the dream team!",
    rating: 5,
    initial: "D",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader eyebrow="Bride Stories" title="Loved by brides across two states" />
        <div className="mt-16 grid md:grid-cols-3 gap-7">
          {reviews.map((r) => (
            <article key={r.name} className="relative rounded-3xl bg-card border border-border/60 p-8 hover:shadow-luxe transition">
              <Quote className="size-10 text-gold/40" />
              <p className="mt-4 text-base leading-relaxed text-foreground/90">"{r.text}"</p>
              <div className="mt-6 flex gap-0.5">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="size-4 fill-gold text-gold" />
                ))}
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-border/60 pt-5">
                <div className="size-12 rounded-full bg-gradient-luxe text-primary-foreground grid place-items-center font-display text-lg">
                  {r.initial}
                </div>
                <div>
                  <p className="font-medium">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.date}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
