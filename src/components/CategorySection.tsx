import { motion } from "framer-motion";
import ProductCard from "./ProductCard";
import { Product } from "@/data/products";

type Props = {
  id: string;
  name: string;
  description: string;
  products: Product[];
  image: string;
};

const CategorySection = ({ id, name, description, products, image }: Props) => (
  <section id={id} className="py-16 md:py-24">
    <div className="container">
      <div className="grid md:grid-cols-[280px_1fr] gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="md:sticky md:top-24"
        >
          <img
            src={image}
            alt={name}
            className="w-full rounded-xl aspect-square object-cover mb-4"
            style={{ outline: "1px solid rgba(0,0,0,0.08)", outlineOffset: "-1px" }}
          />
          <h2 className="text-foreground" style={{ fontSize: "clamp(1.8rem, 3vw + 1rem, 2.5rem)" }}>
            {name}
          </h2>
          <p className="mt-2 text-muted-foreground">{description}</p>
        </motion.div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default CategorySection;
