# CafeTrack API Documentation

## Base URL
`/api/entries`

## Endpoints

### GET /api/entries
Fetch all expense entries.

**Response:**
```json
{
  "entries": [
    {
      "id": 1,
      "itemName": "Tomatoes",
      "category": "Veggies",
      "quantity": 5,
      "unit": "kg",
      "price": 250,
      "notes": "Fresh from local market",
      "date": "2024-11-04"
    }
  ]
}
```

### POST /api/entries
Create a new expense entry.

**Request Body:**
```json
{
  "itemName": "Coffee Beans",
  "category": "Beverages",
  "quantity": 2,
  "unit": "kg",
  "price": 1200,
  "notes": "Premium arabica blend"
}
```

**Response:**
```json
{
  "entry": {
    "id": 1730901234567,
    "itemName": "Coffee Beans",
    "category": "Beverages",
    "quantity": 2,
    "unit": "kg",
    "price": 1200,
    "notes": "Premium arabica blend",
    "date": "2024-11-06"
  }
}
```

### DELETE /api/entries/[id]
Delete an expense entry by ID.

**Response:**
```json
{
  "message": "Entry deleted successfully"
}
```

### PATCH /api/entries/[id]
Update an expense entry by ID.

**Request Body:**
```json
{
  "price": 1300,
  "notes": "Updated price"
}
```

**Response:**
```json
{
  "entry": {
    "id": 1,
    "itemName": "Coffee Beans",
    "category": "Beverages",
    "quantity": 2,
    "unit": "kg",
    "price": 1300,
    "notes": "Updated price",
    "date": "2024-11-06"
  }
}
```

## Error Responses

All endpoints return appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

Error response format:
```json
{
  "error": "Error message description"
}
```

## Data Storage

Currently using file-based JSON storage in `/data/entries.json`. For production, consider migrating to:
- PostgreSQL with Prisma
- MongoDB
- Supabase
- PlanetScale
