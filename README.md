# CafeTrack - Expense Management

A modern expense tracking application built with Next.js, React, and TypeScript.

## Features

- ✅ **Smart Expense Tracking**: Add items with auto-category and auto-unit selection
- ✅ **Interactive Pie Chart**: Visual spending analysis with hover effects and detailed tooltips
- ✅ **Notion-Inspired UI**: Clean, modern interface with smooth animations and gradients
- ✅ **Dark Mode**: Seamless theme switching with system preference detection
- ✅ **Unit Management**: Proper unit display (kg, L, pieces, etc.) instead of just numbers
- ✅ **Data Persistence**: Automatic local storage for your expense data
- ✅ **Real-time Analytics**: Live category breakdown with percentages and averages
- ✅ **Responsive Design**: Works perfectly on desktop and mobile devices
- ✅ **Modern Tech Stack**: Built with Next.js 15, React 19, TypeScript, and Tailwind CSS
- ✅ **Enhanced UX**: Hover effects, smooth transitions, and intuitive form flow

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Visit [http://localhost:3000](http://localhost:3000) to use the application.

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui with Radix primitives
- **Icons**: Lucide React
- **Data Storage**: Browser localStorage
- **Form Handling**: React Hook Form with Zod validation

## Project Structure

```
├── app/                    # Next.js app directory
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   └── cafe-track.tsx    # Main application component
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── types/                # TypeScript type definitions
└── public/               # Static assets
```

## Recent Improvements

### 🎨 **Complete UI Redesign (Soothing & Smooth)**
- **Dynamic Background Gradients**: Smooth 700ms transition from white→slate→blue (light) to slate→indigo (dark)
- **Eye-Catching Totals**: Gradient text (emerald→teal→cyan) for all expense totals
- **Gradient Category Cards**: Progressive opacity gradient from top to bottom for depth
- **Glassmorphism Effects**: 40px backdrop blur with 80% opacity for tooltips
- **Smooth Animations**: 300-700ms transitions with cubic-bezier easing

### 📊 **Revolutionary Pie Chart Experience**
- **Isolated Segment Elevation**: Only the hovered segment expands outward (135px vs 120px)
- **Ultra-Smooth Animations**: 600ms ease-out transitions for buttery smooth interactions
- **Enhanced Tooltips**: 80% blur with translucent background that completely obscures content beneath
- **Rich Interactive Labels**: Dynamic labels that scale and highlight with hover states
- **Center Total Display**: Beautiful center text showing total expenses
- **Synchronized Highlighting**: Perfect sync between chart segments and category breakdown cards
- **Gradient Category Cards**: Smooth gradient from lighter to darker shades top to bottom

### 🔧 **Rock-Solid Dark Mode & Functionality**
- **Bulletproof Dark Mode**: Completely rewritten theme provider with proper hydration handling
- **Instant Theme Switching**: Smooth 500ms transitions between light and dark modes
- **System Preference Detection**: Automatically detects and applies user's preferred theme
- **Global Smooth Transitions**: Every element transitions smoothly with 300ms easing
- **Soothing Color Palette**: Carefully crafted slate, emerald, and teal colors for maximum comfort
- **Enhanced Accessibility**: Proper contrast ratios and smooth focus states

### 🚀 **Technical Improvements**
- **Theme Provider**: Proper React context for theme management
- **Recharts Integration**: Professional charting library with smooth animations
- **TypeScript Enhancement**: Better type definitions for units and categories
- **Performance**: Optimized rendering and smooth transitions

## Development

The application uses modern React patterns with hooks for state management and localStorage for data persistence. All expense data is stored locally in your browser.

## Contributing

Feel free to submit issues and enhancement requests!