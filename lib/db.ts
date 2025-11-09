import { ExpenseEntry } from "@/types"
import fs from "fs"
import path from "path"

const DB_PATH = path.join(process.cwd(), "data", "entries.json")

// Ensure data directory exists
function ensureDataDir() {
  const dataDir = path.join(process.cwd(), "data")
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
}

// Initialize database with default entries
const defaultEntries: ExpenseEntry[] = [
  {
    id: 1,
    itemName: "Tomatoes",
    category: "Veggies",
    quantity: 5,
    unit: "kg",
    price: 250,
    notes: "Fresh from local market",
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  },
  {
    id: 2,
    itemName: "Coffee Beans",
    category: "Beverages",
    quantity: 2,
    unit: "kg",
    price: 1200,
    notes: "Premium arabica blend",
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  },
  {
    id: 3,
    itemName: "Milk",
    category: "Dairy",
    quantity: 10,
    unit: "L",
    price: 600,
    notes: "",
    date: new Date().toISOString().split('T')[0]
  }
]

export function readEntries(): ExpenseEntry[] {
  try {
    ensureDataDir()
    
    if (!fs.existsSync(DB_PATH)) {
      writeEntries(defaultEntries)
      return defaultEntries
    }
    
    const data = fs.readFileSync(DB_PATH, "utf-8")
    return JSON.parse(data)
  } catch (error) {
    console.error("Error reading entries:", error)
    return defaultEntries
  }
}

export function writeEntries(entries: ExpenseEntry[]): void {
  try {
    ensureDataDir()
    fs.writeFileSync(DB_PATH, JSON.stringify(entries, null, 2), "utf-8")
  } catch (error) {
    console.error("Error writing entries:", error)
    throw new Error("Failed to save entries")
  }
}

export function addEntry(entry: Omit<ExpenseEntry, "id" | "date">): ExpenseEntry {
  const entries = readEntries()
  const newEntry: ExpenseEntry = {
    ...entry,
    id: Date.now(),
    date: new Date().toISOString().split('T')[0]
  }
  
  writeEntries([newEntry, ...entries])
  return newEntry
}

export function deleteEntry(id: number): boolean {
  const entries = readEntries()
  const filteredEntries = entries.filter(entry => entry.id !== id)
  
  if (filteredEntries.length === entries.length) {
    return false // Entry not found
  }
  
  writeEntries(filteredEntries)
  return true
}

export function updateEntry(id: number, updates: Partial<ExpenseEntry>): ExpenseEntry | null {
  const entries = readEntries()
  const entryIndex = entries.findIndex(entry => entry.id === id)
  
  if (entryIndex === -1) {
    return null
  }
  
  entries[entryIndex] = {
    ...entries[entryIndex],
    ...updates,
    id // Ensure ID doesn't change
  }
  
  writeEntries(entries)
  return entries[entryIndex]
}
