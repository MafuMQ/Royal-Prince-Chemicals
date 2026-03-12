import { motion } from "framer-motion";
import { Truck, Clock } from "lucide-react";
import heroImage from "@/assets/hero-cleaning.jpg";

const Hero = () => (
  <section className="relative overflow-hidden bg-card">
    <div className="container py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <h1 className="text-foreground leading-tight" style={{ fontSize: "clamp(2.5rem, 5vw + 1rem, 4rem)" }}>
            Professional Cleaning Supplies, Delivered.
          </h1>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed max-w-lg">
            Royal Prince Chemicals supplies car care, household, and maintenance cleaning products across Soweto and beyond.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href="#car-care"
              className="inline-flex items-center bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium text-base min-h-[44px] transition-colors hover:bg-primary/90 active:scale-[0.98]"
            >
              Browse Car Care
            </a>
            <a
              href="#household"
              className="inline-flex items-center bg-card text-card-foreground px-6 py-3 rounded-lg font-medium text-base min-h-[44px] transition-all hover:bg-background active:scale-[0.98]"
              style={{ boxShadow: "0 0 0 1px rgba(0,0,0,.08)" }}
            >
              Browse Household
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <Truck className="w-4 h-4 text-primary" />
              Free delivery in Soweto
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              24-hour service
            </span>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
          className="relative"
        >
          <img
            src={heroImage}
            alt="Professional cleaning supplies by Royal Prince Chemicals"
            className="w-full rounded-xl object-cover aspect-[16/10]"
          />
        </motion.div>
      </div>
    </div>
  </section>
);

export default Hero;
