import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { ExpenseEntry, CategoryData, CATEGORY_COLORS } from "@/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short', 
    day: 'numeric'
  })
}

export function calculateCategoryData(entries: ExpenseEntry[]): CategoryData[] {
  const categoryMap = new Map<string, { value: number; count: number }>()
  
  entries.forEach(entry => {
    const existing = categoryMap.get(entry.category) || { value: 0, count: 0 }
    categoryMap.set(entry.category, {
      value: existing.value + entry.price,
      count: existing.count + 1
    })
  })
  
  return Array.from(categoryMap.entries()).map(([name, data]) => ({
    name,
    value: data.value,
    count: data.count,
    color: CATEGORY_COLORS[name as keyof typeof CATEGORY_COLORS] || "#6b7280"
  }))
}

export function getTotalExpenses(entries: ExpenseEntry[]): number {
  return entries.reduce((total, entry) => total + entry.price, 0)
}

export function getUniqueCategories(entries: ExpenseEntry[]): string[] {
  return Array.from(new Set(entries.map(entry => entry.category)))
}