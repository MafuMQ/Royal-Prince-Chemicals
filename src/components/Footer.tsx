import { Phone, MapPin, Truck } from "lucide-react";
import { WHATSAPP_ORDER, WHATSAPP_SUPPORT } from "@/data/products";

const Footer = () => (
  <footer className="bg-card border-t border-border py-12">
    <div className="container">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div>
          <h3 className="font-semibold text-foreground text-lg">Royal Prince Chemicals</h3>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            Professional cleaning supplies for car care, household, and maintenance. Serving Soweto and surrounding areas.
          </p>
        </div>
        <div>
          <h4 className="font-medium text-foreground mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" />
              <a href={WHATSAPP_SUPPORT} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                078 237 5334 — Customer Service
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" />
              <a href={WHATSAPP_ORDER} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                063 894 4270 — Orders & Inquiries
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium text-foreground mb-3">Delivery</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-primary" />
              Free delivery in and around Soweto
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Outside Soweto — R150
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-8 pt-6 border-t border-border text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Royal Prince Chemicals LTD (Pty). All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
