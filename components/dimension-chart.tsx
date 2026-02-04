"use client"

import { useState, useEffect } from "react"
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts"
import type { DimensionScore } from "@/lib/quiz-data"
import { dimensionLabels } from "@/lib/quiz-data"

interface DimensionChartProps {
  dimensions: DimensionScore
}

export function DimensionChart({ dimensions }: DimensionChartProps) {
  const [animatedDimensions, setAnimatedDimensions] = useState<DimensionScore>({
    security: 0,
    emotionalSensitivity: 0,
    socialEnergy: 0,
    intimacyComfort: 0,
  })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const visibilityTimer = setTimeout(() => setIsVisible(true), 100)
    const animationTimer = setTimeout(() => {
      setAnimatedDimensions(dimensions)
    }, 300)
    return () => {
      clearTimeout(visibilityTimer)
      clearTimeout(animationTimer)
    }
  }, [dimensions])

  const data = Object.entries(animatedDimensions).map(([key, value]) => ({
    dimension: dimensionLabels[key as keyof DimensionScore],
    value,
    fullMark: 100,
  }))

  return (
    <div 
      className={`w-full h-[300px] md:h-[350px] transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 scale-100" : "opacity-0 scale-75"
      }`}
    >
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <defs>
            <linearGradient id="radarGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#C4A99B" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#A8B5A0" stopOpacity={0.3} />
            </linearGradient>
          </defs>
          <PolarGrid 
            stroke="#9A8A7B" 
            strokeOpacity={0.3}
            gridType="polygon"
          />
          <PolarAngleAxis 
            dataKey="dimension" 
            tick={{ 
              fill: "#6B5E53", 
              fontSize: 12,
              fontWeight: 500,
            }}
            tickLine={false}
          />
          <PolarRadiusAxis 
            angle={30} 
            domain={[0, 100]} 
            tick={false}
            axisLine={false}
          />
          <Radar
            name="Your Profile"
            dataKey="value"
            stroke="#C4A99B"
            fill="url(#radarGradient)"
            fillOpacity={1}
            strokeWidth={2}
            animationDuration={1200}
            animationEasing="ease-out"
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}

interface EnergyBarsProps {
  dimensions: DimensionScore
}

export function EnergyBars({ dimensions }: EnergyBarsProps) {
  const entries = Object.entries(dimensions) as [keyof DimensionScore, number][]

  return (
    <div className="space-y-5">
      {entries.map(([key, value]) => (
        <div key={key} className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-foreground">
              {dimensionLabels[key]}
            </span>
            <span className="text-sm font-semibold text-primary">
              {value}%
            </span>
          </div>
          <div className="h-2.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000 ease-out"
              style={{ 
                width: `${value}%`,
                animationDelay: "0.5s",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
