import { MessageCircle } from "lucide-react";

export function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/919951905313?text=Hi%20Brides%20of%20Telugu"
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 size-14 rounded-full bg-gradient-luxe text-primary-foreground grid place-items-center shadow-luxe hover:scale-110 transition animate-float"
    >
      <MessageCircle className="size-6" />
    </a>
  );
}
