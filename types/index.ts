export interface ExpenseEntry {
  id: number
  itemName: string
  category: string
  quantity: number
  unit: string
  price: number
  notes: string
  date: string
}

export interface CategoryData {
  name: string
  value: number
  count: number
  color: string
  [key: string]: any
}

export type Category = "Veggies" | "Cutlery" | "Rations" | "Dairy" | "Beverages" | "Miscellaneous"

export const CATEGORIES: Category[] = [
  "Veggies",
  "Cutlery", 
  "Rations",
  "Dairy",
  "Beverages",
  "Miscellaneous"
]

export const CATEGORY_COLORS: Record<Category, string> = {
  Veggies: "#10b981", // Emerald-500 - soothing green
  Cutlery: "#6366f1", // Indigo-500 - calming blue-purple
  Rations: "#f59e0b", // Amber-500 - warm golden
  Dairy: "#8b5cf6", // Violet-500 - soft purple
  Beverages: "#06b6d4", // Cyan-500 - refreshing blue
  Miscellaneous: "#64748b" // Slate-500 - neutral gray
}

export const ITEM_SUGGESTIONS = [
  "Tomatoes",
  "Onions", 
  "Potatoes",
  "Carrots",
  "Lettuce",
  "Spinach",
  "Coffee Beans",
  "Tea Leaves",
  "Juice",
  "Soda",
  "Water Bottles",
  "Milk",
  "Cheese",
  "Butter",
  "Yogurt",
  "Cream",
  "Rice",
  "Wheat",
  "Sugar",
  "Salt",
  "Oil",
  "Plates",
  "Cups",
  "Spoons",
  "Forks",
  "Knives"
]

export const ITEM_CATEGORY_MAP: Record<string, Category> = {
  // Veggies
  "Tomatoes": "Veggies",
  "Onions": "Veggies",
  "Potatoes": "Veggies",
  "Carrots": "Veggies",
  "Lettuce": "Veggies",
  "Spinach": "Veggies",
  
  // Beverages
  "Coffee Beans": "Beverages",
  "Tea Leaves": "Beverages",
  "Juice": "Beverages",
  "Soda": "Beverages",
  "Water Bottles": "Beverages",
  
  // Dairy
  "Milk": "Dairy",
  "Cheese": "Dairy",
  "Butter": "Dairy",
  "Yogurt": "Dairy",
  "Cream": "Dairy",
  
  // Rations
  "Rice": "Rations",
  "Wheat": "Rations",
  "Sugar": "Rations",
  "Salt": "Rations",
  "Oil": "Rations",
  
  // Cutlery
  "Plates": "Cutlery",
  "Cups": "Cutlery",
  "Spoons": "Cutlery",
  "Forks": "Cutlery",
  "Knives": "Cutlery"
}

export const ITEM_UNIT_MAP: Record<string, string> = {
  // Veggies - typically sold by weight
  "Tomatoes": "kg",
  "Onions": "kg", 
  "Potatoes": "kg",
  "Carrots": "kg",
  "Lettuce": "pieces",
  "Spinach": "bunches",
  
  // Beverages - typically sold by volume or weight
  "Coffee Beans": "kg",
  "Tea Leaves": "g",
  "Juice": "L",
  "Soda": "L",
  "Water Bottles": "pieces",
  
  // Dairy - typically sold by volume or weight
  "Milk": "L",
  "Cheese": "g",
  "Butter": "g",
  "Yogurt": "pieces",
  "Cream": "mL",
  
  // Rations - typically sold by weight
  "Rice": "kg",
  "Wheat": "kg",
  "Sugar": "kg",
  "Salt": "g",
  "Oil": "L",
  
  // Cutlery - typically sold by pieces
  "Plates": "pieces",
  "Cups": "pieces",
  "Spoons": "pieces",
  "Forks": "pieces",
  "Knives": "pieces"
}

export const UNIT_OPTIONS = ["pieces", "kg", "g", "L", "mL", "bunches", "packets", "boxes"]