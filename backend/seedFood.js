const mongoose = require("mongoose");
const Food = require("./models/Food");
require("dotenv").config();

const foods = [
  {
    name: "Cheese Burger",
    price: 120,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
    category: "Burger",
  },
  {
    name: "Chicken Burger",
    price: 150,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
    category: "Burger",
  },
  {
    name: "Veg Burger",
    price: 100,
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086",
    category: "Burger",
  },
  {
    name: "Double Patty Burger",
    price: 180,
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5",
    category: "Burger",
  },
  {
    name: "French Fries",
    price: 80,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877",
    category: "Fries",
  },
  {
    name: "Peri Peri Fries",
    price: 100,
    image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d",
    category: "Fries",
  },
  {
    name: "Cheese Fries",
    price: 120,
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713",
    category: "Fries",
  },
  {
    name: "Coke",
    price: 50,
    image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13",
    category: "Drink",
  },
  {
    name: "Pepsi",
    price: 50,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e",
    category: "Drink",
  },
  {
    name: "Cold Coffee",
    price: 90,
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c",
    category: "Drink",
  },
  {
    name: "Chicken Nuggets",
    price: 130,
    image: "https://images.unsplash.com/photo-1562967914-608f82629710",
    category: "Snacks",
  },
  {
    name: "Veg Nuggets",
    price: 110,
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5",
    category: "Snacks",
  },
  {
    name: "Garlic Bread",
    price: 95,
   image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec",
    category: "Snacks",
  },
  {
    name: "Grilled Sandwich",
    price: 110,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af",
    category: "Snacks",
  },
  {
    name: "Pizza Puff",
    price: 70,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
    category: "Snacks",
  },
  {
    name: "Momos",
    price: 120,
    image: "https://images.unsplash.com/photo-1626776876729-bab4369a5a5a",
    category: "Snacks",
  },
  {
    name: "Spring Roll",
    price: 100,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950",
    category: "Snacks",
  },
  {
    name: "Popcorn",
    price: 85,
    image: "https://images.unsplash.com/photo-1585647347384-2593bc35786b",
    category: "Snacks",
  },
  {
    name: "Brownie",
    price: 90,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c",
    category: "Dessert",
  },
  {
    name: "Ice Cream",
    price: 70,
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb",
    category: "Dessert",
  },
  {
    name: "Chocolate Sundae",
    price: 95,
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371",
    category: "Dessert",
  },
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");
    await Food.deleteMany();
    await Food.insertMany(foods);
    console.log("Food data seeded successfully");
    process.exit();
  })
  .catch((err) => {
    console.log("Error seeding food:", err);
    process.exit(1);
  });