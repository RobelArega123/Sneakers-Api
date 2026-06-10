# Sneakers API — Node + Express + MongoDB

A REST API for managing sneaker data built with Node.js, Express, and MongoDB, running in a VS Code Dev Container.

## Data Model

```json
{ "name": "Air Jordan 1", "brand": "Nike", "price": 180, "size": 10 }
```

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/health | Check API and database connection |
| GET | /api/sneakers | List all sneakers |
| GET | /api/sneakers?brand=Nike | Filter by brand |
| GET | /api/sneakers?minPrice=50&maxPrice=200 | Filter by price range |
| GET | /api/sneakers?size=10 | Filter by size |
| GET | /api/sneakers/:id | Get one sneaker |
| POST | /api/sneakers | Create a sneaker |
| PUT | /api/sneakers/:id | Replace a sneaker |
| PATCH | /api/sneakers/:id | Partially update a sneaker |
| DELETE | /api/sneakers/:id | Delete a sneaker |

## Questions

**What is the purpose of using .env?**
The `.env` file stores environment variables like the database connection string, database name, collection name, and port number. This keeps sensitive configuration out of the source code so it doesn't get pushed to GitHub, and makes it easy to change settings without modifying the code itself.

**How does this filter code work?**
```javascript
if (query.minPrice || query.maxPrice) {
    filter.price = {};
    if (query.minPrice) filter.price.$gte = Number(query.minPrice);
    if (query.maxPrice) filter.price.$lte = Number(query.maxPrice);
}
```
This builds a MongoDB range query dynamically. If either `minPrice` or `maxPrice` is provided in the URL, it creates a price filter object. `$gte` means "greater than or equal to" and `$lte` means "less than or equal to". So `?minPrice=50&maxPrice=200` becomes `{ price: { $gte: 50, $lte: 200 } }` in MongoDB.

**What is seed.js used for?**
`seed.js` pre-populates the database with sample sneaker data. It connects to MongoDB, clears any existing sneakers, and inserts 20 sneakers so the API has data to work with right away. You run it once with `npm run seed` before starting the server.

**What is the difference between PUT and PATCH?**
PUT replaces the entire document — you must send all fields or they will be lost. PATCH only updates the fields you send. For example, sending `{ "price": 425 }` with PATCH only changes the price while keeping name, brand, and size the same.

## Screenshots

### GET /api/health
![health](screenshots/health.png)

### GET /api/sneakers (all)
![all sneakers](screenshots/get-all.png)

### GET /api/sneakers?brand=Nike
![filter by brand](screenshots/get-brand.png)

### GET /api/sneakers?minPrice=50&maxPrice=100
![filter by price](screenshots/get-price.png)

### GET /api/sneakers?size=10
![filter by size](screenshots/get-size.png)

### GET /api/sneakers/:id
![get by id](screenshots/get-id.png)

### POST /api/sneakers
![create sneaker](screenshots/post.png)

### PUT /api/sneakers/:id
![replace sneaker](screenshots/put.png)

### PATCH /api/sneakers/:id
![update sneaker](screenshots/patch.png)

### DELETE /api/sneakers/:id
![delete sneaker](screenshots/delete.png)