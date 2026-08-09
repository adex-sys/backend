import { sequelize } from "./config/database";
import { Furniture } from "./models/furniture.model";
import { configDotenv } from "dotenv";

configDotenv();

const furnitureData = [
  {
    name: "Velvet Lounge Chair",
    description: "A plush accent chair upholstered in deep emerald velvet.",
    tag: "New",
    category: "Seating",
    images: ["https://example.com/images/velvet-chair.jpg"],
    accent: "#0F5132",
    price: 899.99,
  },
  {
    name: "Oak Dining Table",
    description: "Solid oak dining table with a hand-finished natural grain.",
    tag: "Bestseller",
    category: "Tables",
    images: ["https://example.com/images/oak-table.jpg"],
    accent: "#8B5E3C",
    price: 1499.0,
  },
  {
    name: "Linen Sofa",
    description: "A three-seater sofa in soft, breathable linen fabric.",
    tag: "Featured",
    category: "Seating",
    images: ["https://example.com/images/linen-sofa.jpg"],
    accent: "#D8CFC4",
    price: 2199.0,
  },
  {
    name: "Brass Floor Lamp",
    description: "Minimalist brass floor lamp with a warm frosted shade.",
    tag: "New",
    category: "Lighting",
    images: ["https://example.com/images/brass-lamp.jpg"],
    accent: "#C9A227",
    price: 349.5,
  },
];

const seed = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connected to DB for seeding...");

    await Furniture.bulkCreate(furnitureData as any);
    console.log(`Seeded ${furnitureData.length} furniture items.`);

    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err);
    process.exit(1);
  }
};

seed();