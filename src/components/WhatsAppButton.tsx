import { MessageCircle } from "lucide-react";
import { WHATSAPP_ORDER } from "@/data/products";

const WhatsAppButton = () => (
  <a
    href={WHATSAPP_ORDER}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-whatsapp text-primary-foreground p-4 rounded-full shadow-lg hover:scale-105 transition-transform min-h-[56px] min-w-[56px] flex items-center justify-center"
    aria-label="Order via WhatsApp"
  >
    <MessageCircle className="w-6 h-6" />
  </a>
);

export default WhatsAppButton;
