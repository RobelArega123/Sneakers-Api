require("dotenv").config();

const { MongoClient } = require("mongodb");

const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = process.env.DB_NAME;
const COLLECTION_NAME = process.env.COLLECTION_NAME;

const sneakers = [
  { name: "Air Jordan 1 Retro High OG", brand: "Nike", price: 180, size: 10 },
  { name: "Air Jordan 1 Retro High OG", brand: "Nike", price: 180, size: 11 },
  { name: "Air Force 1 Low", brand: "Nike", price: 110, size: 9 },
  { name: "Air Max 90", brand: "Nike", price: 120, size: 10 },
  { name: "Dunk Low Panda", brand: "Nike", price: 110, size: 10 },
  { name: "Dunk Low Panda", brand: "Nike", price: 110, size: 12 },
  { name: "Yeezy Boost 350 V2 Zebra", brand: "Adidas", price: 220, size: 10 },
  { name: "Yeezy Boost 350 V2 Cream", brand: "Adidas", price: 210, size: 9 },
  { name: "Ultraboost 22", brand: "Adidas", price: 190, size: 11 },
  { name: "Stan Smith", brand: "Adidas", price: 85, size: 10 },
  { name: "New Balance 550 White Green", brand: "New Balance", price: 110, size: 10 },
  { name: "New Balance 990v5", brand: "New Balance", price: 185, size: 11 },
  { name: "574 Core", brand: "New Balance", price: 80, size: 9 },
  { name: "Classic Leather", brand: "Reebok", price: 75, size: 10 },
  { name: "Club C 85", brand: "Reebok", price: 80, size: 10 },
  { name: "Old Skool", brand: "Vans", price: 65, size: 10 },
  { name: "Sk8-Hi", brand: "Vans", price: 70, size: 11 },
  { name: "Chuck Taylor All Star", brand: "Converse", price: 60, size: 10 },
  { name: "Chuck 70 High Top", brand: "Converse", price: 85, size: 9 },
  { name: "Suede Classic", brand: "Puma", price: 70, size: 10 }
];

async function seed() {
  const client = new MongoClient(MONGODB_URI);

  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db(DB_NAME);
    const collection = db.collection(COLLECTION_NAME);

    await collection.deleteMany({});
    console.log("Cleared existing sneakers");

    const result = await collection.insertMany(sneakers);
    console.log(`Inserted ${result.insertedCount} sneakers`);

  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
    console.log("Disconnected from MongoDB");
  }
}

seed();