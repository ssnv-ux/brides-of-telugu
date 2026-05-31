import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import { SectionHeader } from "./SectionHeader";

const images = [
  { src: g3, alt: "Telugu bride and groom exchanging garlands", h: "row-span-2" },
  { src: g1, alt: "Floral mandap decoration", h: "" },
  { src: g5, alt: "Bridal makeup close-up", h: "" },
  { src: g4, alt: "Bridal gold jewellery flat lay", h: "row-span-2" },
  { src: g2, alt: "Mehendi henna design on bridal hands", h: "" },
  { src: g6, alt: "Luxury wedding table setting with pink roses", h: "" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-gradient-soft">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Real Weddings"
          title="Inspiration from real Telugu brides"
          desc="A curated gallery of magical moments — mandaps, makeup, mehendi and more."
        />
        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 grid-rows-2 gap-4 md:gap-5 auto-rows-[200px] md:auto-rows-[260px]">
          {images.map((im, i) => (
            <figure
              key={i}
              className={`group relative overflow-hidden rounded-2xl shadow-soft ${im.h}`}
            >
              <img
                src={im.src}
                alt={im.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
