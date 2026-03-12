export type ProductVariant = {
  size: string;
  price: number | null; // null = "Price on request"
};

export type Product = {
  id: string;
  name: string;
  category: "car-care" | "household" | "maintenance";
  variants: ProductVariant[];
};

export const products: Product[] = [
  // Car Care
  { id: "cc-01", name: "Wash and Wax", category: "car-care", variants: [{ size: "5L", price: 100 }, { size: "25L", price: 410 }] },
  { id: "cc-02", name: "Dashshine", category: "car-care", variants: [{ size: "5L", price: 250 }, { size: "25L", price: 1200 }] },
  { id: "cc-03", name: "Car Shampoo", category: "car-care", variants: [{ size: "5L", price: 70 }, { size: "25L", price: 250 }] },
  { id: "cc-04", name: "Car Body Wax", category: "car-care", variants: [{ size: "5L", price: 330 }, { size: "25L", price: 1385.35 }] },
  { id: "cc-05", name: "Leather Car Cleaner", category: "car-care", variants: [{ size: "1L", price: 80 }] },
  { id: "cc-06", name: "Engine Cleaner", category: "car-care", variants: [{ size: "500ml", price: 35 }, { size: "5L", price: 150 }] },
  { id: "cc-07", name: "Wheel Cleaner", category: "car-care", variants: [{ size: "1L", price: 40 }] },
  { id: "cc-08", name: "Air Freshener", category: "car-care", variants: [{ size: "5L", price: 220 }] },

  // Household
  { id: "hh-01", name: "Dish Washer", category: "household", variants: [{ size: "2L", price: 50 }, { size: "5L", price: 100 }] },
  { id: "hh-02", name: "Pine Gel", category: "household", variants: [{ size: "2L", price: 40 }, { size: "5L", price: 120 }] },
  { id: "hh-03", name: "Bleach", category: "household", variants: [{ size: "5L", price: 40 }] },
  { id: "hh-04", name: "Multipurpose Cleaner", category: "household", variants: [{ size: "5L", price: 55 }] },
  { id: "hh-05", name: "Floor Buff", category: "household", variants: [{ size: "25L", price: 550 }] },
  { id: "hh-06", name: "Floor Wax", category: "household", variants: [{ size: "25L", price: 650 }] },

  // Maintenance
  { id: "mt-01", name: "Deo Blocks", category: "maintenance", variants: [{ size: "1kg", price: 80 }, { size: "5kg", price: 390 }] },
  { id: "mt-02", name: "Urine Bowl Cleaner", category: "maintenance", variants: [{ size: "5L", price: 110 }, { size: "25L", price: 430 }] },
  { id: "mt-03", name: "Drain Cleaner", category: "maintenance", variants: [{ size: "5L", price: 150 }, { size: "25L", price: 500 }] },
];

export const categories = [
  { id: "car-care", name: "Car Care", description: "Professional car cleaning & detailing products" },
  { id: "household", name: "Household", description: "Everyday cleaning for a spotless home" },
  { id: "maintenance", name: "Maintenance", description: "Industrial-strength maintenance solutions" },
] as const;

export const WHATSAPP_ORDER = "https://wa.me/27638944270";
export const WHATSAPP_SUPPORT = "https://wa.me/27782375334";
