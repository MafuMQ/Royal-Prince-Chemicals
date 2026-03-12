import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { products, categories } from "@/data/products";

import categoryCarCare from "@/assets/category-carcare.jpg";
import categoryHousehold from "@/assets/category-household.jpg";
import categoryMaintenance from "@/assets/category-maintenance.jpg";

const categoryImages: Record<string, string> = {
  "car-care": categoryCarCare,
  household: categoryHousehold,
  maintenance: categoryMaintenance,
};

const Index = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <Hero />
    {categories.map((cat) => (
      <CategorySection
        key={cat.id}
        id={cat.id}
        name={cat.name}
        description={cat.description}
        products={products.filter((p) => p.category === cat.id)}
        image={categoryImages[cat.id]}
      />
    ))}
    <Footer />
    <WhatsAppButton />
  </div>
);

export default Index;
