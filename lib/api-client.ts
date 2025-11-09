import { ExpenseEntry } from "@/types"

const API_BASE = "/api/entries"

export async function fetchEntries(): Promise<ExpenseEntry[]> {
  const response = await fetch(API_BASE)
  
  if (!response.ok) {
    throw new Error("Failed to fetch entries")
  }
  
  const data = await response.json()
  return data.entries
}

export async function createEntry(entry: Omit<ExpenseEntry, "id" | "date">): Promise<ExpenseEntry> {
  const response = await fetch(API_BASE, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(entry)
  })
  
  if (!response.ok) {
    throw new Error("Failed to create entry")
  }
  
  const data = await response.json()
  return data.entry
}

export async function removeEntry(id: number): Promise<void> {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: "DELETE"
  })
  
  if (!response.ok) {
    throw new Error("Failed to delete entry")
  }
}

export async function modifyEntry(id: number, updates: Partial<ExpenseEntry>): Promise<ExpenseEntry> {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(updates)
  })
  
  if (!response.ok) {
    throw new Error("Failed to update entry")
  }
  
  const data = await response.json()
  return data.entry
}
