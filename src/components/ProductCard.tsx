import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Product, WHATSAPP_ORDER } from "@/data/products";

const formatPrice = (price: number | null) => {
  if (price === null) return "Price on request";
  return `R${price.toLocaleString("en-ZA", { minimumFractionDigits: price % 1 !== 0 ? 2 : 0 })}`;
};

const ProductCard = ({ product, index }: { product: Product; index: number }) => {
  const lowestPrice = product.variants.reduce<number | null>((min, v) => {
    if (v.price === null) return min;
    return min === null ? v.price : Math.min(min, v.price);
  }, null);

  const orderMessage = `Hi, I'd like to order: ${product.name}. Please send me more details.`;
  const orderUrl = `${WHATSAPP_ORDER}?text=${encodeURIComponent(orderMessage)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.05 }}
      className="bg-card rounded-xl overflow-hidden shadow-card transition-shadow duration-200 hover:shadow-card-hover flex flex-col"
    >
      <div className="bg-secondary aspect-square flex items-center justify-center p-6">
        <div className="text-center">
          <span className="text-3xl font-bold text-foreground">{product.name.charAt(0)}</span>
          <p className="text-xs text-muted-foreground mt-1">{product.id.toUpperCase()}</p>
        </div>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-card-foreground">{product.name}</h3>
        <div className="mt-2 space-y-1">
          {product.variants.map((v, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span className="text-muted-foreground">{v.size}</span>
              <span className="font-medium text-foreground tabular-nums">{formatPrice(v.price)}</span>
            </div>
          ))}
        </div>
        {lowestPrice !== null && (
          <p className="mt-2 mb-4 text-xs text-muted-foreground">
            From <span className="font-semibold text-foreground tabular-nums">R{lowestPrice}</span>
          </p>
        )}
        <a
          href={orderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto pt-4 inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg font-medium text-sm min-h-[44px] transition-colors hover:bg-primary/90 active:scale-[0.98] w-full text-center"
        >
          <MessageCircle className="w-4 h-4" />
          Request Order
        </a>
      </div>
    </motion.div>
  );
};

export default ProductCard;
