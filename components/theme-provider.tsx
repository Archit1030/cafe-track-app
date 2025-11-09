"use client"

import * as React from "react"

type Theme = "dark" | "light"

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const initialState: ThemeProviderState = {
  theme: "light",
  setTheme: () => null,
  toggleTheme: () => null,
}

const ThemeProviderContext = React.createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  defaultTheme = "light",
  storageKey = "cafetrack-theme",
  ...props
}: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState<Theme>(defaultTheme)
  const [mounted, setMounted] = React.useState(false)

  // Initialize theme on mount
  React.useEffect(() => {
    const root = window.document.documentElement
    const savedTheme = localStorage?.getItem(storageKey) as Theme
    
    let initialTheme: Theme
    if (savedTheme && (savedTheme === "light" || savedTheme === "dark")) {
      initialTheme = savedTheme
    } else {
      initialTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
      localStorage?.setItem(storageKey, initialTheme)
    }
    
    setThemeState(initialTheme)
    root.classList.remove("light", "dark")
    root.classList.add(initialTheme)
    root.style.colorScheme = initialTheme
    setMounted(true)
  }, [storageKey])

  // Apply theme changes
  const setTheme = React.useCallback((newTheme: Theme) => {
    const root = window.document.documentElement
    
    root.classList.remove("light", "dark")
    root.classList.add(newTheme)
    root.style.colorScheme = newTheme
    
    localStorage?.setItem(storageKey, newTheme)
    setThemeState(newTheme)
  }, [storageKey])

  const toggleTheme = React.useCallback(() => {
    const newTheme = theme === "dark" ? "light" : "dark"
    setTheme(newTheme)
  }, [theme, setTheme])

  const value = React.useMemo(() => ({
    theme,
    setTheme,
    toggleTheme,
  }), [theme, setTheme, toggleTheme])

  if (!mounted) {
    return <div style={{ visibility: 'hidden' }}>{children}</div>
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = React.useContext(ThemeProviderContext)

  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider")

  return context
}
