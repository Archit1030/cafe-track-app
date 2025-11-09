"use client"

import { useState } from "react"
import { useLocalStorage } from "@/hooks/use-local-storage"
import { useTheme } from "@/components/theme-provider"
import { ExpenseEntry, CATEGORIES, ITEM_SUGGESTIONS, ITEM_CATEGORY_MAP, ITEM_UNIT_MAP, UNIT_OPTIONS } from "@/types"
import { formatCurrency, formatDate, calculateCategoryData, getTotalExpenses } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import EnhancedPieChart from "@/components/enhanced-pie-chart"
import { Coffee, Plus, Search, DollarSign, Package, FileText, Trash2, BarChart3, Moon, Sun, Sparkles } from "lucide-react"

const initialEntries: ExpenseEntry[] = [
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

export default function CafeTrack() {
  const [entries, setEntries] = useLocalStorage<ExpenseEntry[]>("cafetrack-entries", initialEntries)
  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    quantity: 1,
    unit: "",
    price: 0,
    notes: ""
  })
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null)
  const { theme, toggleTheme } = useTheme()

  // Auto-select category and unit when item is selected
  const handleItemNameChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      itemName: value,
      category: ITEM_CATEGORY_MAP[value] || prev.category,
      unit: ITEM_UNIT_MAP[value] || prev.unit
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newEntry: ExpenseEntry = {
      id: Date.now(),
      ...formData,
      date: new Date().toISOString().split('T')[0]
    }

    setEntries(prev => [newEntry, ...prev])
    setFormData({
      itemName: "",
      category: "",
      quantity: 1,
      unit: "",
      price: 0,
      notes: ""
    })
  }

  const deleteEntry = (id: number) => {
    setEntries(prev => prev.filter(entry => entry.id !== id))
  }

  const categoryData = calculateCategoryData(entries)
  const totalExpenses = getTotalExpenses(entries)
  const uniqueCategories = categoryData.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900 transition-all duration-700 ease-in-out">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/25">
                <Coffee className="w-7 h-7 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-2 border-white dark:border-slate-900 animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 dark:from-slate-100 dark:via-slate-200 dark:to-slate-300 bg-clip-text text-transparent flex items-center gap-2">
                CafeTrack
                <Sparkles className="w-6 h-6 text-emerald-500" />
              </h1>
              <p className="text-slate-600 dark:text-slate-400 font-medium">Smart expense tracking for your cafe</p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="h-11 w-11 rounded-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 hover:bg-white dark:hover:bg-slate-800 hover:scale-105 transition-all duration-300 shadow-lg shadow-slate-500/10"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5 text-amber-500 transition-transform duration-300 hover:rotate-180" />
            ) : (
              <Moon className="w-5 h-5 text-slate-600 transition-transform duration-300 hover:rotate-12" />
            )}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="group relative overflow-hidden rounded-3xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 hover:border-emerald-300/50 dark:hover:border-emerald-600/50 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-1">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 dark:from-emerald-950/20 dark:to-teal-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Total Expenses</p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 dark:from-emerald-400 dark:via-teal-400 dark:to-cyan-400 bg-clip-text text-transparent">{formatCurrency(totalExpenses)}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-900/50 dark:to-teal-900/50 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-emerald-500/20">
                  <DollarSign className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-3xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 hover:border-blue-300/50 dark:hover:border-blue-600/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 dark:from-blue-950/20 dark:to-indigo-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Total Entries</p>
                  <p className="text-3xl font-bold text-slate-800 dark:text-slate-100">{entries.length}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/50 dark:to-indigo-900/50 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-blue-500/20">
                  <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-3xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 hover:border-violet-300/50 dark:hover:border-violet-600/50 transition-all duration-500 hover:shadow-2xl hover:shadow-violet-500/10 hover:-translate-y-1">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-50/50 to-purple-50/50 dark:from-violet-950/20 dark:to-purple-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Categories</p>
                  <p className="text-3xl font-bold text-slate-800 dark:text-slate-100">{uniqueCategories}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/50 dark:to-purple-900/50 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-violet-500/20">
                  <Package className="w-6 h-6 text-violet-600 dark:text-violet-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden shadow-xl shadow-slate-500/5">
          <div className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/25">
                <Plus className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Add New Entry</h2>
                <p className="text-slate-600 dark:text-slate-400 text-sm">Track your cafe expenses and inventory</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="itemName" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Item Name
                  </Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      id="itemName"
                      list="item-suggestions"
                      placeholder="Start typing..."
                      className="pl-10 h-12 bg-slate-50/50 dark:bg-slate-700/50 border-slate-200/50 dark:border-slate-600/50 rounded-2xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300 backdrop-blur-sm"
                      value={formData.itemName}
                      onChange={(e) => handleItemNameChange(e.target.value)}
                      required
                    />
                    <datalist id="item-suggestions">
                      {ITEM_SUGGESTIONS.map(item => (
                        <option key={item} value={item} />
                      ))}
                    </datalist>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Category
                  </Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))} required>
                    <SelectTrigger className="h-12 bg-slate-50/50 dark:bg-slate-700/50 border-slate-200/50 dark:border-slate-600/50 rounded-2xl backdrop-blur-sm">
                      <SelectValue placeholder="Auto-selected..." />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl border-slate-200/50 dark:border-slate-600/50 backdrop-blur-sm bg-white/95 dark:bg-slate-800/95">
                      {CATEGORIES.map(category => (
                        <SelectItem key={category} value={category} className="rounded-xl">
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quantity" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Quantity
                  </Label>
                  <div className="relative">
                    <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      id="quantity"
                      type="number"
                      min="0.01"
                      step="0.01"
                      placeholder="e.g., 5, 2.5, 10..."
                      className="pl-10 h-12 bg-slate-50/50 dark:bg-slate-700/50 border-slate-200/50 dark:border-slate-600/50 rounded-2xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300 backdrop-blur-sm"
                      value={formData.quantity}
                      onChange={(e) => setFormData(prev => ({ ...prev, quantity: parseFloat(e.target.value) || 0 }))}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="unit" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Unit
                  </Label>
                  <Select value={formData.unit} onValueChange={(value) => setFormData(prev => ({ ...prev, unit: value }))} required>
                    <SelectTrigger className="h-12 bg-slate-50/50 dark:bg-slate-700/50 border-slate-200/50 dark:border-slate-600/50 rounded-2xl backdrop-blur-sm">
                      <SelectValue placeholder="Auto-selected..." />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl border-slate-200/50 dark:border-slate-600/50 backdrop-blur-sm bg-white/95 dark:bg-slate-800/95">
                      {UNIT_OPTIONS.map(unit => (
                        <SelectItem key={unit} value={unit} className="rounded-xl">
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="price" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Price (₹)
                  </Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      id="price"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      className="pl-10 h-12 bg-slate-50/50 dark:bg-slate-700/50 border-slate-200/50 dark:border-slate-600/50 rounded-2xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300 backdrop-blur-sm"
                      value={formData.price}
                      onChange={(e) => setFormData(prev => ({ ...prev, price: parseFloat(e.target.value) || 0 }))}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes" className="text-sm font-medium text-slate-700 dark:text-slate-400">
                  Notes (Optional)
                </Label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Textarea
                    id="notes"
                    placeholder="Quality notes, issues, or reviews..."
                    className="pl-10 min-h-[100px] bg-slate-50/50 dark:bg-slate-700/50 border-slate-200/50 dark:border-slate-600/50 rounded-2xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300 resize-none backdrop-blur-sm"
                    value={formData.notes}
                    onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-600 hover:via-teal-600 hover:to-cyan-600 text-white font-medium rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-emerald-500/25 hover:-translate-y-0.5"
              >
                <Plus className="w-5 h-5 mr-2" />
                Add Entry
              </Button>
            </form>
          </div>
        </div>

        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden shadow-xl shadow-slate-500/5">
          <Tabs defaultValue="entries" className="w-full">
            <div className="border-b border-slate-200/50 dark:border-slate-700/50 px-8 pt-6">
              <TabsList className="grid w-full grid-cols-2 bg-slate-100/50 dark:bg-slate-700/50 rounded-2xl p-1 backdrop-blur-sm">
                <TabsTrigger 
                  value="entries" 
                  className="flex items-center gap-2 rounded-xl data-[state=active]:bg-white/90 dark:data-[state=active]:bg-slate-600/90 data-[state=active]:shadow-lg transition-all duration-300"
                >
                  <FileText className="w-4 h-4" />
                  Recent Entries
                </TabsTrigger>
                <TabsTrigger 
                  value="analysis" 
                  className="flex items-center gap-2 rounded-xl data-[state=active]:bg-white/90 dark:data-[state=active]:bg-slate-600/90 data-[state=active]:shadow-lg transition-all duration-300"
                >
                  <BarChart3 className="w-4 h-4" />
                  Analytics
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="entries" className="p-8">
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Recent Entries</h3>
                  <div className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 via-indigo-100 to-violet-100 dark:from-blue-900/30 dark:via-indigo-900/30 dark:to-violet-900/30 border border-blue-200/50 dark:border-blue-700/50">
                    <span className="text-sm font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-blue-400 dark:via-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">{formatCurrency(totalExpenses)}</span>
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400"> • {entries.length} items</span>
                  </div>
                </div>

                {entries.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <FileText className="w-8 h-8 text-slate-400" />
                    </div>
                    <h4 className="text-lg font-medium text-slate-800 dark:text-slate-100 mb-2">No entries yet</h4>
                    <p className="text-slate-600 dark:text-slate-400">Add your first expense entry to get started</p>
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full">
                      <thead className="bg-slate-50 dark:bg-slate-800/50">
                        <tr>
                          <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400 text-sm">Item</th>
                          <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400 text-sm">Category</th>
                          <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400 text-sm">Quantity</th>
                          <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400 text-sm">Price</th>
                          <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400 text-sm">Date</th>
                          <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400 text-sm">Notes</th>
                          <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400 text-sm">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {entries.map((entry) => (
                          <tr key={entry.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                            <td className="p-4 font-medium text-slate-800 dark:text-slate-100">{entry.itemName}</td>
                            <td className="p-4">
                              <Badge
                                style={{
                                  backgroundColor: categoryData.find(c => c.name === entry.category)?.color + "15",
                                  color: categoryData.find(c => c.name === entry.category)?.color,
                                  border: `1px solid ${categoryData.find(c => c.name === entry.category)?.color}30`
                                }}
                                className="rounded-full px-3 py-1 text-xs font-medium"
                              >
                                {entry.category}
                              </Badge>
                            </td>
                            <td className="p-4 text-slate-600 dark:text-slate-300">
                              {entry.quantity} {entry.unit}
                            </td>
                            <td className="p-4 font-medium text-slate-800 dark:text-slate-100">{formatCurrency(entry.price)}</td>
                            <td className="p-4 text-slate-500 dark:text-slate-400 text-sm">{formatDate(entry.date)}</td>
                            <td className="p-4">
                              {entry.notes ? (
                                <div className="flex items-center gap-2 max-w-32">
                                  <FileText className="w-3 h-3 text-slate-400 flex-shrink-0" />
                                  <span className="text-xs text-slate-500 dark:text-slate-400 truncate">{entry.notes}</span>
                                </div>
                              ) : (
                                <span className="text-slate-300 dark:text-slate-600">—</span>
                              )}
                            </td>
                            <td className="p-4">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteEntry(entry.id)}
                                className="h-8 w-8 p-0 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="analysis" className="p-8">
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Spending Analytics</h3>
                  <div className="px-4 py-2 rounded-full bg-gradient-to-r from-emerald-100 via-teal-100 to-cyan-100 dark:from-emerald-900/30 dark:via-teal-900/30 dark:to-cyan-900/30 border border-emerald-200/50 dark:border-emerald-700/50">
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Total: </span>
                    <span className="text-sm font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 dark:from-emerald-400 dark:via-teal-400 dark:to-cyan-400 bg-clip-text text-transparent">{formatCurrency(totalExpenses)}</span>
                  </div>
                </div>

                {categoryData.length > 0 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-slate-50/50 dark:bg-slate-700/30 rounded-3xl p-6 backdrop-blur-sm">
                      <h4 className="font-semibold text-slate-800 dark:text-slate-100 mb-6 text-center">Spending Distribution</h4>
                      <EnhancedPieChart
                        data={categoryData}
                        totalExpenses={totalExpenses}
                        hoveredSegment={hoveredSegment}
                        onSegmentHover={setHoveredSegment}
                      />
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-slate-800 dark:text-slate-100">Category Breakdown</h4>
                      <div className="space-y-3">
                        {categoryData.map((item) => (
                            <div 
                              key={item.name} 
                              className={`group relative overflow-hidden rounded-2xl p-4 border transition-all duration-300 cursor-pointer ${
                                hoveredSegment === item.name 
                                  ? 'border-slate-300 dark:border-slate-600 shadow-xl scale-105 -translate-y-1' 
                                  : 'border-slate-200/50 dark:border-slate-700/50 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-lg'
                              }`}
                              style={{
                                backgroundColor: hoveredSegment === item.name 
                                  ? `${item.color}20`
                                  : 'transparent'
                              }}
                              onMouseEnter={() => setHoveredSegment(item.name)}
                              onMouseLeave={() => setHoveredSegment(null)}
                            >
                              <div className="flex items-center gap-4">
                                <div 
                                  className={`w-5 h-5 rounded-full shadow-lg transition-all duration-300 ${
                                    hoveredSegment === item.name ? 'scale-125 ring-2 ring-white/50' : ''
                                  }`}
                                  style={{ backgroundColor: item.color }} 
                                />
                                <div className="flex-1 min-w-0">
                                  <div className="font-semibold text-slate-800 dark:text-slate-100">{item.name}</div>
                                  <div className="text-sm text-slate-600 dark:text-slate-400">
                                    {item.count} items • {((item.value / totalExpenses) * 100).toFixed(1)}%
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="font-bold text-slate-800 dark:text-slate-100">{formatCurrency(item.value)}</div>
                                  <div className="text-sm text-slate-600 dark:text-slate-400">
                                    {formatCurrency(Math.round(item.value / item.count))} avg
                                  </div>
                                </div>
                              </div>
                            </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-3xl flex items-center justify-center mx-auto mb-4">
                      <BarChart3 className="w-10 h-10 text-slate-400" />
                    </div>
                    <h4 className="text-lg font-medium text-slate-800 dark:text-slate-100 mb-2">No data to analyze</h4>
                    <p className="text-slate-600 dark:text-slate-400">Add some expense entries to see your spending breakdown</p>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}