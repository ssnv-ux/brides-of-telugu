import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeader } from "./SectionHeader";

const faqs = [
  { q: "How do I book a vendor?", a: "Browse our curated categories, view a vendor's profile, then connect via WhatsApp or submit a quick inquiry. Our team can also help match you with the perfect vendor for your budget and style." },
  { q: "Are vendors verified?", a: "Yes — every vendor on Brides of Telugu is personally vetted for quality, professionalism and authenticity before being featured." },
  { q: "Can I contact vendors directly?", a: "Absolutely. Each vendor profile has a direct WhatsApp button and inquiry form so you can connect instantly." },
  { q: "Is registration free for brides?", a: "Yes, exploring vendors, viewing portfolios and sending inquiries is completely free for brides and families." },
  { q: "Which locations are covered?", a: "We cover all major cities across Andhra Pradesh and Telangana — Hyderabad, Vijayawada, Visakhapatnam, Tirupati, Guntur and more, with destination wedding support globally." },
];

export function FAQ() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <SectionHeader eyebrow="FAQ" title="Questions, gracefully answered" />
        <Accordion type="single" collapsible className="mt-12">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-b border-border/60">
              <AccordionTrigger className="text-left font-display text-lg hover:text-primary py-6">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
