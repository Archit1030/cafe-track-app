"use client"

import React, { useState, useMemo } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { formatCurrency } from '@/lib/utils'
import { CategoryData } from '@/types'

interface EnhancedPieChartProps {
  data: CategoryData[]
  totalExpenses: number
  hoveredSegment: string | null
  onSegmentHover: (segmentName: string | null) => void
}

const RADIAN = Math.PI / 180

const CustomizedLabel = ({
  cx, cy, midAngle, innerRadius, outerRadius, percent, index, name, isHovered
}: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * (isHovered ? 1.3 : 1.1)
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)

  if (percent < 0.05) return null // Don't show labels for segments less than 5%

  return (
    <text 
      x={x} 
      y={y} 
      fill="currentColor" 
      textAnchor={x > cx ? 'start' : 'end'} 
      dominantBaseline="central"
      className={`text-xs font-medium transition-all duration-300 ${
        isHovered ? 'text-slate-800 dark:text-slate-100 scale-110' : 'text-slate-600 dark:text-slate-400'
      }`}
    >
      {`${name} ${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

export default function EnhancedPieChart({ 
  data, 
  totalExpenses, 
  hoveredSegment, 
  onSegmentHover 
}: EnhancedPieChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const enhancedData = useMemo(() => 
    data.map((item, index) => ({
      ...item,
      isHovered: hoveredSegment === item.name,
      index
    })), [data, hoveredSegment]
  )

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index)
    onSegmentHover(data[index]?.name || null)
  }

  const onPieLeave = () => {
    setActiveIndex(null)
    onSegmentHover(null)
  }

  const renderCustomizedCell = (entry: any, index: number) => {
    const isActive = activeIndex === index || hoveredSegment === entry.name
    
    return (
      <Cell
        key={`cell-${index}`}
        fill={entry.color}
        stroke="white"
        strokeWidth={isActive ? 4 : 2}
        style={{
          filter: isActive ? 'brightness(1.15) drop-shadow(0 8px 16px rgba(0,0,0,0.2))' : 'brightness(1)',
          transformOrigin: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      />
    )
  }

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload[0]) {
      const data = payload[0].payload
      return (
        <div 
          className="relative p-5 rounded-3xl shadow-2xl border-2 border-slate-300 dark:border-slate-600 transform transition-all duration-200 z-[9999]"
          style={{
            backgroundColor: 'rgb(255, 255, 255)',
            position: 'relative',
            zIndex: 9999,
          }}
        >
          <div className="absolute inset-0 bg-white dark:bg-slate-800 rounded-3xl" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div 
                className="w-5 h-5 rounded-full shadow-lg" 
                style={{ backgroundColor: data.color }} 
              />
              <span className="font-bold text-slate-900 dark:text-slate-50 text-lg">{data.name}</span>
            </div>
            <div className="space-y-3 text-sm min-w-[220px]">
              <div className="flex justify-between items-center">
                <span className="text-slate-700 dark:text-slate-200 font-medium">Amount:</span>
                <span className="font-bold text-slate-900 dark:text-slate-50">{formatCurrency(data.value)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-700 dark:text-slate-200 font-medium">Items:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-100">{data.count}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-700 dark:text-slate-200 font-medium">Percentage:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-100">{((data.value / totalExpenses) * 100).toFixed(1)}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-700 dark:text-slate-200 font-medium">Average:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-100">{formatCurrency(Math.round(data.value / data.count))}</span>
              </div>
            </div>
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <div className="relative" style={{ isolation: 'isolate' }}>
      <div className="relative z-10">
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={enhancedData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={(props: any) => <CustomizedLabel {...props} isHovered={props.payload?.isHovered} />}
              outerRadius={(entry: any) => {
                const index = enhancedData.findIndex(d => d.name === entry.name)
                return (activeIndex === index || hoveredSegment === entry.name) ? 135 : 120
              }}
              innerRadius={60}
              paddingAngle={2}
              dataKey="value"
              animationBegin={0}
              animationDuration={600}
              animationEasing="ease-out"
              onMouseEnter={onPieEnter}
              onMouseLeave={onPieLeave}
            >
              {enhancedData.map((entry, index) => renderCustomizedCell(entry, index))}
            </Pie>
            <Tooltip 
              content={<CustomTooltip />}
              wrapperStyle={{ zIndex: 9999 }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      {/* Center text - lower z-index */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="text-center">
          <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">
            {formatCurrency(totalExpenses)}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">
            Total Spent
          </div>
        </div>
      </div>
    </div>
  )
}