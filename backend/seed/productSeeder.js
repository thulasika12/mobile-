const dotenv = require("dotenv");
const Product = require("../models/Product");
const connectDB = require("../config/db");

dotenv.config();
connectDB();

const products = [
  {
    name: "Silicone iPhone 14 Case",
    description: "Premium silicone back cover for iPhone 14 with shockproof protection.",
    category: "Phone Cases",
    brand: "Apple Style",
    price: 2500,
    stock: 15,
    image: "https://images.unsplash.com/photo-1601593346740-925612772716?w=800",
    isFeatured: true
  },
  {
    name: "Samsung Fast Charger 25W",
    description: "Fast charger suitable for Samsung smartphones.",
    category: "Chargers",
    brand: "Samsung",
    price: 4200,
    stock: 20,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800",
    isFeatured: true
  },
  {
    name: "Type-C Fast Charging Cable",
    description: "Durable Type-C cable with fast charging support.",
    category: "Cables",
    brand: "Anker",
    price: 1500,
    stock: 30,
    image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=800",
    isFeatured: false
  },
  {
    name: "Wireless Bluetooth Earbuds",
    description: "High-quality wireless earbuds with long battery life.",
    category: "Audio Accessories",
    brand: "JBL",
    price: 8900,
    stock: 10,
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800",
    isFeatured: true
  },
  {
    name: "10000mAh Power Bank",
    description: "Portable fast charging power bank with dual USB output.",
    category: "Power Banks",
    brand: "Xiaomi",
    price: 6500,
    stock: 18,
    image: "https://images.unsplash.com/photo-1587033411391-5d9e51cce126?w=800",
    isFeatured: true
  }
];

const importData = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("Sample products inserted successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importData();