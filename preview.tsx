"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Combobox } from "@/components/ui/combobox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
// import { ChartContainer, ChartTooltip } from "@/components/ui/chart"
import {
  LogOut,
  Plus,
  FileText,
  Calendar,
  TrendingUp,
  DollarSign,
  Database,
  Zap,
  Activity,
  Terminal,
  Cpu,
} from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock data
const initialEntries = [
  {
    id: 1,
    itemName: "Tomatoes",
    category: "Veggies",
    quantity: 10,
    price: 120,
    notes: "Fresh and good quality",
    date: "2024-01-15",
  },
  {
    id: 2,
    itemName: "Coffee Beans",
    category: "Beverages",
    quantity: 2,
    price: 800,
    notes: "",
    date: "2024-01-14",
  },
  {
    id: 3,
    itemName: "Milk",
    category: "Dairy",
    quantity: 5,
    price: 250,
    notes: "Organic milk",
    date: "2024-01-13",
  },
  {
    id: 4,
    itemName: "Rice",
    category: "Rations",
    quantity: 1,
    price: 300,
    notes: "Basmati rice",
    date: "2024-01-12",
  },
  {
    id: 5,
    itemName: "Plates",
    category: "Cutlery",
    quantity: 6,
    price: 240,
    notes: "Ceramic plates",
    date: "2024-01-11",
  },
]

const categories = ["Veggies", "Cutlery", "Rations", "Dairy", "Beverages", "Miscellaneous"]

const itemSuggestions = [
  { value: "tomatoes", label: "Tomatoes" },
  { value: "onions", label: "Onions" },
  { value: "potatoes", label: "Potatoes" },
  { value: "carrots", label: "Carrots" },
  { value: "lettuce", label: "Lettuce" },
  { value: "spinach", label: "Spinach" },
  { value: "coffee-beans", label: "Coffee Beans" },
  { value: "tea-leaves", label: "Tea Leaves" },
  { value: "juice", label: "Juice" },
  { value: "soda", label: "Soda" },
  { value: "water-bottles", label: "Water Bottles" },
  { value: "milk", label: "Milk" },
  { value: "cheese", label: "Cheese" },
  { value: "butter", label: "Butter" },
  { value: "yogurt", label: "Yogurt" },
  { value: "cream", label: "Cream" },
  { value: "rice", label: "Rice" },
  { value: "wheat", label: "Wheat" },
  { value: "sugar", label: "Sugar" },
  { value: "salt", label: "Salt" },
  { value: "oil", label: "Oil" },
  { value: "plates", label: "Plates" },
  { value: "cups", label: "Cups" },
  { value: "spoons", label: "Spoons" },
  { value: "forks", label: "Forks" },
  { value: "knives", label: "Knives" },
]

// Light Cyberpunk themed chart colors
const chartColors = {
  Veggies: "#00B300", // Darker Green for light theme
  Cutlery: "#00B3B3", // Darker Cyan
  Rations: "#6B46C1", // Darker Purple
  Dairy: "#E11D48", // Darker Pink
  Beverages: "#F59E0B", // Darker Yellow
  Miscellaneous: "#FF6600", // Orange
}

export default function CyberCafeTrack() {
  const [entries, setEntries] = useState(initialEntries)
  const [customCategories, setCustomCategories] = useState(categories)
  const [isLoggedIn, setIsLoggedIn] = useState(true)
  const [showCategoryDialog, setShowCategoryDialog] = useState(false)
  const [showMappingDialog, setShowMappingDialog] = useState(false)
  const [newCategory, setNewCategory] = useState("")
  const [newMappingItem, setNewMappingItem] = useState("")
  const [newMappingCategory, setNewMappingCategory] = useState("")
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    quantity: "",
    price: "",
    notes: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.itemName || !formData.category || !formData.quantity || !formData.price) {
      return
    }

    const newEntry = {
      id: entries.length + 1,
      itemName: formData.itemName,
      category: formData.category,
      quantity: Number.parseInt(formData.quantity),
      price: Number.parseFloat(formData.price),
      notes: formData.notes,
      date: new Date().toISOString().split("T")[0],
    }

    setEntries([newEntry, ...entries])
    setFormData({
      itemName: "",
      category: "",
      quantity: "",
      price: "",
      notes: "",
    })
  }

  const addCategory = () => {
    if (newCategory && !customCategories.includes(newCategory)) {
      setCustomCategories([...customCategories, newCategory])
      setNewCategory("")
      setShowCategoryDialog(false)
    }
  }

  // Calculate chart data
  const chartData = customCategories
    .map((category) => {
      const total = entries.filter((entry) => entry.category === category).reduce((sum, entry) => sum + entry.price, 0)
      return {
        name: category,
        value: total,
        fill: chartColors[category as keyof typeof chartColors] || "#00B3B3",
      }
    })
    .filter((item) => item.value > 0)

  const totalSpent = entries.reduce((sum, entry) => sum + entry.price, 0)

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background cyber-grid flex items-center justify-center">
        <div className="cyber-card p-8 w-full max-w-md cyber-slide-in">
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="w-20 h-20 flex items-center justify-center neon-glow-cyan cyber-pulse rounded-lg">
                <Terminal className="w-12 h-12" style={{ color: "#00B3B3" }} />
              </div>
            </div>
            <div>
              <h1 className="cyber-title text-3xl mb-2">CAFETRACK</h1>
              <p className="cyber-subtitle text-sm">NEURAL EXPENSE INTERFACE</p>
            </div>
            <Button onClick={() => setIsLoggedIn(true)} className="cyber-button w-full py-3">
              <Zap className="w-4 h-4 mr-2" />
              INITIALIZE
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background cyber-grid">
      {/* Navigation */}
      <nav className="cyber-nav px-6 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 flex items-center justify-center neon-glow-cyan cyber-flicker rounded-lg">
              <Terminal className="w-6 h-6" style={{ color: "#00B3B3" }} />
            </div>
            <div>
              <h1 className="cyber-title text-xl">CAFETRACK</h1>
              <p className="cyber-subtitle text-xs">v2.1.0</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="cyber-mono text-xs" style={{ color: "#00B3B3" }}>
              <Activity className="w-4 h-4 inline mr-1" />
              ONLINE
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsLoggedIn(false)}
              className="cyber-button text-xs px-3"
            >
              <LogOut className="w-4 h-4 mr-1" />
              EXIT
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="cyber-stat-card p-6 cyber-slide-in transform hover:scale-105 transition-all duration-300 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="cyber-subtitle text-sm mb-2 opacity-80">TOTAL CREDITS</p>
                <p className="cyber-mono text-3xl font-bold" style={{ color: "#00B3B3" }}>
                  ₹{totalSpent.toLocaleString()}
                </p>
              </div>
              <div className="w-14 h-14 flex items-center justify-center neon-glow-cyan rounded-lg">
                <DollarSign className="w-8 h-8" style={{ color: "#00B3B3" }} />
              </div>
            </div>
          </div>

          <div
            className="cyber-stat-card p-6 cyber-slide-in transform hover:scale-105 transition-all duration-300 rounded-lg"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="cyber-subtitle text-sm mb-2 opacity-80">DATA ENTRIES</p>
                <p className="cyber-mono text-3xl font-bold" style={{ color: "#6B46C1" }}>
                  {entries.length}
                </p>
              </div>
              <div className="w-14 h-14 flex items-center justify-center neon-glow-purple rounded-lg">
                <Database className="w-8 h-8" style={{ color: "#6B46C1" }} />
              </div>
            </div>
          </div>

          <div
            className="cyber-stat-card p-6 cyber-slide-in transform hover:scale-105 transition-all duration-300 sm:col-span-2 lg:col-span-1 rounded-lg"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="cyber-subtitle text-sm mb-2 opacity-80">CATEGORIES</p>
                <p className="cyber-mono text-3xl font-bold" style={{ color: "#00B300" }}>
                  {chartData.length}
                </p>
              </div>
              <div className="w-14 h-14 flex items-center justify-center neon-glow-green rounded-lg">
                <Cpu className="w-8 h-8" style={{ color: "#00B300" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Main Input Form */}
        <div className="cyber-card p-8 cyber-slide-in rounded-lg" style={{ animationDelay: "0.3s" }}>
          <div className="mb-6">
            <h2 className="cyber-title text-lg mb-2">DATA INPUT TERMINAL</h2>
            <p className="cyber-subtitle text-sm">ENTER NEW EXPENSE RECORD</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              <div className="space-y-3">
                <Label className="cyber-subtitle text-sm font-semibold">ITEM_NAME</Label>
                <Combobox
                  options={itemSuggestions}
                  value={formData.itemName}
                  onValueChange={(value) => {
                    const selectedItem = itemSuggestions.find((item) => item.value === value)
                    setFormData({ ...formData, itemName: selectedItem?.label || value })
                  }}
                  placeholder="search_items..."
                  searchPlaceholder="query..."
                  emptyText="no_results_found"
                  className="cyber-input h-12 rounded-lg"
                />
              </div>

              <div className="space-y-3">
                <Label className="cyber-subtitle text-sm font-semibold">CATEGORY</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger className="cyber-input h-12 rounded-lg">
                    <SelectValue placeholder="select_category..." />
                  </SelectTrigger>
                  <SelectContent
                    className="cyber-card border-2 backdrop-blur-xl rounded-lg"
                    style={{ borderColor: "#00B3B3" }}
                  >
                    {customCategories.map((category) => (
                      <SelectItem
                        key={category}
                        value={category}
                        className="cyber-mono hover:bg-cyan-500/10 transition-colors rounded-md"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-3 h-3 rounded-sm"
                            style={{
                              backgroundColor: chartColors[category as keyof typeof chartColors],
                              boxShadow: `0 0 10px ${chartColors[category as keyof typeof chartColors]}40`,
                            }}
                          />
                          {category.toUpperCase()}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label className="cyber-subtitle text-sm font-semibold">QUANTITY</Label>
                <Input
                  type="number"
                  placeholder="0"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  className="cyber-input h-12 rounded-lg"
                />
              </div>

              <div className="space-y-3">
                <Label className="cyber-subtitle text-sm font-semibold">PRICE_₹</Label>
                <Input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="cyber-input h-12 rounded-lg"
                />
              </div>

              <div className="space-y-3">
                <Label className="cyber-subtitle text-sm font-semibold">TIMESTAMP</Label>
                <div className="cyber-input h-12 px-4 flex items-center gap-3 rounded-lg">
                  <Calendar className="w-5 h-5" style={{ color: "#00B3B3" }} />
                  <span className="cyber-mono text-sm" style={{ color: "#00B3B3" }}>
                    {new Date().toLocaleDateString("en-CA")}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Label className="cyber-subtitle text-sm font-semibold">NOTES</Label>
              <Textarea
                placeholder="additional_data..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={4}
                className="cyber-input resize-none rounded-lg"
              />
            </div>

            <div className="flex justify-center pt-4">
              <Button type="submit" className="cyber-button px-12 py-4 text-base font-bold rounded-lg">
                <Plus className="w-5 h-5 mr-3" />
                EXECUTE_ENTRY
              </Button>
            </div>
          </form>
        </div>

        {/* Data Visualization */}
        <Tabs defaultValue="entries" className="cyber-slide-in" style={{ animationDelay: "0.4s" }}>
          <TabsList className="cyber-card p-1 grid w-full grid-cols-2 rounded-lg">
            <TabsTrigger value="entries" className="cyber-button data-[state=active]:neon-glow-cyan rounded-md">
              <FileText className="w-4 h-4 mr-2" />
              DATA_LOG
            </TabsTrigger>
            <TabsTrigger value="spending" className="cyber-button data-[state=active]:neon-glow-purple rounded-md">
              <TrendingUp className="w-4 h-4 mr-2" />
              ANALYTICS
            </TabsTrigger>
          </TabsList>

          <TabsContent value="entries" className="mt-6">
            <div className="cyber-card p-6 rounded-lg">
              <div className="mb-6">
                <h3 className="cyber-title text-lg mb-2">RECENT_ENTRIES</h3>
                <p className="cyber-subtitle text-sm">
                  {entries.length} RECORDS • TOTAL: ₹{totalSpent.toLocaleString()}
                </p>
              </div>

              <div className="overflow-x-auto rounded-lg">
                <table className="cyber-table w-full">
                  <thead>
                    <tr>
                      <th className="rounded-tl-lg">ITEM</th>
                      <th>CATEGORY</th>
                      <th>QUANTITY</th>
                      <th>PRICE</th>
                      <th>DATE</th>
                      <th className="rounded-tr-lg">NOTES</th>
                    </tr>
                  </thead>
                  <tbody>
                    {entries.map((entry, index) => (
                      <tr key={entry.id}>
                        <td className={`cyber-mono font-medium ${index === entries.length - 1 ? "rounded-bl-lg" : ""}`}>
                          {entry.itemName}
                        </td>
                        <td>
                          <span
                            className="cyber-badge rounded-md"
                            style={{
                              borderColor: chartColors[entry.category as keyof typeof chartColors],
                              color: chartColors[entry.category as keyof typeof chartColors],
                              backgroundColor: `${chartColors[entry.category as keyof typeof chartColors]}20`,
                            }}
                          >
                            {entry.category}
                          </span>
                        </td>
                        <td className="cyber-mono text-sm">{entry.quantity}</td>
                        <td className="cyber-mono font-medium" style={{ color: "#00B3B3" }}>
                          ₹{entry.price.toLocaleString()}
                        </td>
                        <td className="cyber-mono text-xs text-gray-400">{entry.date}</td>
                        <td className={index === entries.length - 1 ? "rounded-br-lg" : ""}>
                          {entry.notes ? (
                            <div className="flex items-center gap-1" title={entry.notes}>
                              <FileText className="w-3 h-3" style={{ color: "#00B300" }} />
                              <span className="cyber-mono text-xs text-gray-400 truncate max-w-20">{entry.notes}</span>
                            </div>
                          ) : (
                            <span className="text-gray-400">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="spending" className="mt-6">
            <div className="cyber-card p-6 rounded-lg">
              <div className="mb-6">
                <h3 className="cyber-title text-lg mb-2">EXPENSE_ANALYSIS</h3>
                <p className="cyber-subtitle text-sm">
                  TOTAL: ₹{totalSpent.toLocaleString()} • {chartData.length} CATEGORIES
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="cyber-chart-container p-6 flex justify-center rounded-lg">
                  <div className="h-[400px] w-full max-w-md">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <defs>
                          {chartData.map((entry, index) => (
                            <filter key={`glow-${index}`} id={`glow-${index}`}>
                              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                              <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                              </feMerge>
                            </filter>
                          ))}
                        </defs>
                        <Pie
                          data={chartData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={160}
                          paddingAngle={2}
                          dataKey="value"
                          stroke="none"
                        >
                          {chartData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={entry.fill}
                              filter={`url(#glow-${index})`}
                              style={{
                                cursor: "pointer",
                                transition: "all 0.3s ease",
                              }}
                              onMouseEnter={(e) => {
                                const target = e.target as HTMLElement
                                target.style.transform = "scale(1.05)"
                                target.style.transformOrigin = "center"
                                setHoveredCategory(entry.name)
                              }}
                              onMouseLeave={(e) => {
                                const target = e.target as HTMLElement
                                target.style.transform = "scale(1)"
                                setHoveredCategory(null)
                              }}
                            />
                          ))}
                        </Pie>
                        {/* Chart tooltip removed for build compatibility */}
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="cyber-title text-sm mb-4">CATEGORY_BREAKDOWN</h4>
                  {chartData.map((item, index) => (
                    <div
                      key={item.name}
                      className={`cyber-card p-4 cursor-pointer transition-all duration-300 rounded-lg ${
                        hoveredCategory === item.name ? "neon-glow-cyan" : ""
                      }`}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-3 h-3 rounded-sm"
                            style={{
                              backgroundColor: chartColors[item.name as keyof typeof chartColors],
                              boxShadow: `0 0 10px ${chartColors[item.name as keyof typeof chartColors]}40`,
                            }}
                          />
                          <span className="cyber-mono text-sm font-medium">{item.name}</span>
                        </div>
                        <div className="text-right">
                          <span className="cyber-mono text-sm font-bold" style={{ color: "#00B3B3" }}>
                            ₹{item.value.toLocaleString()}
                          </span>
                          <p className="cyber-mono text-xs text-gray-400">
                            {((item.value / totalSpent) * 100).toFixed(1)}%
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-50">
        <Dialog open={showMappingDialog} onOpenChange={setShowMappingDialog}>
          <DialogTrigger asChild>
            <Button className="cyber-fab px-6 py-3 text-sm font-bold shadow-2xl rounded-lg">
              <Plus className="w-5 h-5 mr-2" />
              ADD_MAPPING
            </Button>
          </DialogTrigger>
          <DialogContent className="cyber-card border-2 backdrop-blur-xl rounded-lg" style={{ borderColor: "#00B3B3" }}>
            <DialogHeader>
              <DialogTitle className="cyber-title text-xl mb-2">ITEM_MAPPING</DialogTitle>
              <DialogDescription className="cyber-subtitle text-sm">CREATE ITEM-CATEGORY ASSOCIATION</DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
              <div className="space-y-3">
                <Label className="cyber-subtitle text-sm font-semibold">ITEM_NAME</Label>
                <Input
                  value={newMappingItem}
                  onChange={(e) => setNewMappingItem(e.target.value)}
                  placeholder="enter_item_name..."
                  className="cyber-input h-12 rounded-lg"
                />
              </div>
              <div className="space-y-3">
                <Label className="cyber-subtitle text-sm font-semibold">CATEGORY</Label>
                <Select value={newMappingCategory} onValueChange={setNewMappingCategory}>
                  <SelectTrigger className="cyber-input h-12 rounded-lg">
                    <SelectValue placeholder="select_category..." />
                  </SelectTrigger>
                  <SelectContent
                    className="cyber-card border-2 backdrop-blur-xl rounded-lg"
                    style={{ borderColor: "#00B3B3" }}
                  >
                    {customCategories.map((category) => (
                      <SelectItem
                        key={category}
                        value={category}
                        className="cyber-mono hover:bg-cyan-500/10 rounded-md"
                      >
                        {category.toUpperCase()}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter className="gap-4">
              <Button
                variant="outline"
                onClick={() => setShowMappingDialog(false)}
                className="cyber-button px-6 rounded-lg"
              >
                CANCEL
              </Button>
              <Button onClick={() => setShowMappingDialog(false)} className="cyber-button px-6 rounded-lg">
                EXECUTE
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={showCategoryDialog} onOpenChange={setShowCategoryDialog}>
          <DialogTrigger asChild>
            <Button className="cyber-fab px-6 py-3 text-sm font-bold shadow-2xl rounded-lg">
              <Plus className="w-5 h-5 mr-2" />
              ADD_CATEGORY
            </Button>
          </DialogTrigger>
          <DialogContent className="cyber-card border-2 backdrop-blur-xl rounded-lg" style={{ borderColor: "#6B46C1" }}>
            <DialogHeader>
              <DialogTitle className="cyber-title text-xl mb-2">NEW_CATEGORY</DialogTitle>
              <DialogDescription className="cyber-subtitle text-sm">ADD CATEGORY TO SYSTEM</DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
              <div className="space-y-3">
                <Label className="cyber-subtitle text-sm font-semibold">CATEGORY_NAME</Label>
                <Input
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="enter_category_name..."
                  className="cyber-input h-12 rounded-lg"
                />
              </div>
            </div>
            <DialogFooter className="gap-4">
              <Button
                variant="outline"
                onClick={() => setShowCategoryDialog(false)}
                className="cyber-button px-6 rounded-lg"
              >
                CANCEL
              </Button>
              <Button onClick={addCategory} className="cyber-button px-6 rounded-lg">
                CREATE
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
