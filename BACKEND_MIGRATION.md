# Backend Migration Guide

## What's Been Created

Your CafeTrack app now has a complete backend API with the following structure:

```
app/api/
├── entries/
│   ├── route.ts          # GET all entries, POST new entry
│   └── [id]/
│       └── route.ts      # DELETE and PATCH entry by ID
lib/
├── db.ts                 # File-based database operations
└── api-client.ts         # Frontend API client utilities
data/
└── entries.json          # JSON file storage (auto-created)
```

## API Endpoints

- `GET /api/entries` - Fetch all entries
- `POST /api/entries` - Create new entry
- `DELETE /api/entries/[id]` - Delete entry
- `PATCH /api/entries/[id]` - Update entry

## How to Migrate Frontend

### Option 1: Keep localStorage (Current)
No changes needed. The app continues to work with localStorage.

### Option 2: Use Backend API

Replace the `useLocalStorage` hook in `components/cafe-track.tsx` with API calls:

```typescript
// Replace this:
const [entries, setEntries] = useLocalStorage<ExpenseEntry[]>("cafetrack-entries", initialEntries)

// With this:
const [entries, setEntries] = useState<ExpenseEntry[]>([])
const [loading, setLoading] = useState(true)

useEffect(() => {
  fetchEntries()
    .then(setEntries)
    .catch(console.error)
    .finally(() => setLoading(false))
}, [])

// Update handleSubmit:
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  
  try {
    const newEntry = await createEntry({
      itemName: formData.itemName,
      category: formData.category,
      quantity: formData.quantity,
      unit: formData.unit,
      price: formData.price,
      notes: formData.notes
    })
    
    setEntries(prev => [newEntry, ...prev])
    setFormData({ /* reset */ })
  } catch (error) {
    console.error("Failed to create entry:", error)
  }
}

// Update deleteEntry:
const deleteEntry = async (id: number) => {
  try {
    await removeEntry(id)
    setEntries(prev => prev.filter(entry => entry.id !== id))
  } catch (error) {
    console.error("Failed to delete entry:", error)
  }
}
```

## Database Options

### Current: File-based JSON
- ✅ Simple, no setup required
- ✅ Works locally
- ❌ Not suitable for production
- ❌ No concurrent access support

### Recommended for Production:

#### 1. **Supabase** (Easiest)
```bash
npm install @supabase/supabase-js
```

#### 2. **Prisma + PostgreSQL**
```bash
npm install prisma @prisma/client
npx prisma init
```

#### 3. **MongoDB**
```bash
npm install mongodb
```

## Testing the API

### Using curl:
```bash
# Get all entries
curl http://localhost:3000/api/entries

# Create entry
curl -X POST http://localhost:3000/api/entries \
  -H "Content-Type: application/json" \
  -d '{"itemName":"Test","category":"Veggies","quantity":1,"unit":"kg","price":100,"notes":""}'

# Delete entry
curl -X DELETE http://localhost:3000/api/entries/1

# Update entry
curl -X PATCH http://localhost:3000/api/entries/1 \
  -H "Content-Type: application/json" \
  -d '{"price":150}'
```

### Using the browser:
Visit `http://localhost:3000/api/entries` to see all entries.

## Next Steps

1. **Test the API** - Start your dev server and test the endpoints
2. **Add error handling** - Implement toast notifications for API errors
3. **Add loading states** - Show spinners during API calls
4. **Consider database migration** - Move to a real database for production
5. **Add authentication** - Protect your API routes with auth
6. **Add validation** - Use Zod for request validation

## Environment Variables

For production database, create `.env.local`:

```env
DATABASE_URL="your-database-url"
```

## Security Considerations

- Add rate limiting
- Implement authentication (NextAuth.js)
- Validate all inputs
- Use HTTPS in production
- Add CORS headers if needed
