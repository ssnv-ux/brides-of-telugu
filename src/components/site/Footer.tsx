import { Instagram, Facebook, Youtube, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background/90">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <p className="font-display text-2xl text-background">Brides of Telugu</p>
          <p className="text-xs tracking-[0.3em] uppercase text-background/60 mt-1">Luxury Wedding Marketplace</p>
          <p className="mt-5 text-sm text-background/70 max-w-sm leading-relaxed">
            Everything a Telugu bride needs, curated in one elegant destination. Serving brides across Andhra Pradesh, Telangana and worldwide.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Youtube].map((I, i) => (
              <a key={i} href="#" aria-label="Social" className="size-10 grid place-items-center rounded-full border border-background/20 hover:bg-gold hover:text-foreground hover:border-gold transition">
                <I className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-gold font-medium">Explore</p>
          <ul className="mt-5 space-y-3 text-sm text-background/70">
            <li><a href="#" className="hover:text-gold transition">About Us</a></li>
            <li><a href="#categories" className="hover:text-gold transition">Services</a></li>
            <li><a href="#vendors" className="hover:text-gold transition">Vendors</a></li>
            <li><a href="#" className="hover:text-gold transition">Vendor Registration</a></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-gold font-medium">Contact</p>
          <ul className="mt-5 space-y-3 text-sm text-background/70">
            <li className="flex items-center gap-2"><Phone className="size-4" /> +91 99999 99999</li>
            <li className="flex items-center gap-2"><Mail className="size-4" /> hello@bridesoftelugu.com</li>
            <li><a href="#" className="hover:text-gold transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-gold transition">Terms & Conditions</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6 text-xs text-background/50 flex flex-wrap justify-between gap-3">
          <p>© {new Date().getFullYear()} Brides of Telugu. Crafted with love.</p>
          <p>Hyderabad · Vijayawada · Visakhapatnam</p>
        </div>
      </div>
    </footer>
  );
}
