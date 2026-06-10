require("dotenv").config();

const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = process.env.DB_NAME;
const COLLECTION_NAME = process.env.COLLECTION_NAME;

let db;
let sneakersCollection;

app.get("/api/health", async (req, res) => {
  try {
    await db.command({ ping: 1 });
    res.json({ status: "ok", database: "connected" });
  } catch (e) {
    res.status(500).json({ status: "error", database: "disconnected" });
  }
});

app.get("/api/sneakers", async (req, res) => {
  const filter = {};
  const query = req.query;
  if (query.brand) filter.brand = query.brand;
  if (query.minPrice || query.maxPrice) {
    filter.price = {};
    if (query.minPrice) filter.price.$gte = Number(query.minPrice);
    if (query.maxPrice) filter.price.$lte = Number(query.maxPrice);
  }
  if (query.size) filter.size = Number(query.size);
  const sneakers = await sneakersCollection.find(filter).toArray();
  res.json(sneakers);
});

app.get("/api/sneakers/:id", async (req, res) => {
  const { id } = req.params;
  if (!ObjectId.isValid(id)) return res.status(400).json({ error: "Invalid id" });
  const sneaker = await sneakersCollection.findOne({ _id: new ObjectId(id) });
  if (!sneaker) return res.status(404).json({ error: "Sneaker not found" });
  res.json(sneaker);
});

app.post("/api/sneakers", async (req, res) => {
  const { name, brand, price, size } = req.body;
  if (!name || !brand || price === undefined || size === undefined) {
    return res.status(400).json({ error: "name, brand, price, and size are required" });
  }
  const sneaker = { name, brand, price, size };
  const result = await sneakersCollection.insertOne(sneaker);
  res.status(201).json({ ...sneaker, _id: result.insertedId });
});

app.put("/api/sneakers/:id", async (req, res) => {
  const { id } = req.params;
  if (!ObjectId.isValid(id)) return res.status(400).json({ error: "Invalid id" });
  const { name, brand, price, size } = req.body;
  if (!name || !brand || price === undefined || size === undefined) {
    return res.status(400).json({ error: "name, brand, price, and size are required" });
  }
  const result = await sneakersCollection.replaceOne(
    { _id: new ObjectId(id) },
    { name, brand, price, size }
  );
  if (result.matchedCount === 0) return res.status(404).json({ error: "Sneaker not found" });
  res.json({ _id: id, name, brand, price, size });
});

app.patch("/api/sneakers/:id", async (req, res) => {
  const { id } = req.params;
  if (!ObjectId.isValid(id)) return res.status(400).json({ error: "Invalid id" });
  const result = await sneakersCollection.updateOne(
    { _id: new ObjectId(id) },
    { $set: req.body }
  );
  if (result.matchedCount === 0) return res.status(404).json({ error: "Sneaker not found" });
  res.json({ message: "Sneaker updated" });
});

app.delete("/api/sneakers/:id", async (req, res) => {
  const { id } = req.params;
  if (!ObjectId.isValid(id)) return res.status(400).json({ error: "Invalid id" });
  const result = await sneakersCollection.deleteOne({ _id: new ObjectId(id) });
  if (result.deletedCount === 0) return res.status(404).json({ error: "Sneaker not found" });
  res.json({ message: "Sneaker deleted" });
});

async function startServer() {
  const client = new MongoClient(MONGODB_URI);
  await client.connect();
  db = client.db(DB_NAME);
  sneakersCollection = db.collection(COLLECTION_NAME);
  console.log("Connected to MongoDB");
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error(err);
  process.exit(1);
});