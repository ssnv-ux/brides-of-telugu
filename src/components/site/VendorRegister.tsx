import { useState } from "react";
import { SectionHeader } from "./SectionHeader";
import { Crown } from "lucide-react";

const CATEGORIES = ["Bridal Makeup", "Jewellery", "Photography", "Videography", "Decoration", "Event Management", "Mehendi", "Catering", "Bridal Wear", "Other"];

export function VendorRegister() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="py-24 md:py-32 bg-gradient-soft">
      <div className="mx-auto max-w-6xl px-6 lg:px-10 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <SectionHeader
            eyebrow="For Vendors"
            title="Become a featured vendor on Brides of Telugu"
            desc="Reach thousands of premium brides actively planning their dream wedding."
            align="left"
          />
          <ul className="mt-8 space-y-3 text-foreground/90">
            {["Premium placement across categories", "Direct WhatsApp leads", "Featured in bride newsletters", "Dedicated relationship manager"].map((p) => (
              <li key={p} className="flex items-start gap-3">
                <Crown className="size-5 text-gold mt-0.5 shrink-0" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
          className="rounded-3xl glass p-8 shadow-luxe space-y-4"
        >
          {submitted ? (
            <div className="text-center py-10">
              <div className="mx-auto size-16 rounded-full bg-gradient-luxe text-primary-foreground grid place-items-center text-2xl">✓</div>
              <h3 className="mt-5 font-display text-2xl">Welcome aboard!</h3>
              <p className="mt-2 text-muted-foreground">Our team will reach out within 24 hours.</p>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="Your Name" required />
                <Input label="Business Name" required />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Category</label>
                  <select required className="mt-1.5 w-full rounded-xl bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                    {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <Input label="Location" required />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="Phone" type="tel" required />
                <Input label="Email" type="email" required />
              </div>
              <button type="submit" className="w-full rounded-full bg-gradient-luxe text-primary-foreground py-4 text-sm font-medium shadow-soft hover:opacity-95 transition">
                Become a Featured Vendor
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

function Input({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-muted-foreground font-medium">{label}</label>
      <input {...rest} className="mt-1.5 w-full rounded-xl bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
    </div>
  );
}
