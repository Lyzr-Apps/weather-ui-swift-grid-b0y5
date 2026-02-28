'use client'

import { WiStrongWind, WiHumidity, WiBarometer, WiSunrise, WiSunset } from 'react-icons/wi'
import { FiEye, FiSun } from 'react-icons/fi'

interface MetricWidgetsProps {
  windSpeed: number
  windDirection: string
  windDegree: number
  humidity: number
  uvIndex: number
  pressure: number
  visibility: number
  sunrise: string
  sunset: string
}

function GlassCard({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <div className="rounded-[0.875rem] backdrop-blur-[16px] bg-white/75 dark:bg-gray-900/75 border border-white/[0.18] p-4 shadow-md flex flex-col items-center gap-2 min-h-[180px] justify-center">
      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" style={{ letterSpacing: '0.05em' }}>{title}</span>
      {children}
    </div>
  )
}

function WindWidget({ speed, direction, degree }: { speed: number; direction: string; degree: number }) {
  const r = 50
  const cx = 60
  const cy = 60
  const needleAngle = degree - 90
  const rad = (needleAngle * Math.PI) / 180
  const nx = cx + (r - 8) * Math.cos(rad)
  const ny = cy + (r - 8) * Math.sin(rad)

  return (
    <GlassCard title="Wind">
      <div className="relative w-[120px] h-[120px]">
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="hsl(var(--border))" strokeWidth="2" />
          {['N', 'E', 'S', 'W'].map((d, i) => {
            const a = (i * 90 - 90) * Math.PI / 180
            const tx = cx + (r + 8) * Math.cos(a)
            const ty = cy + (r + 8) * Math.sin(a)
            return <text key={d} x={tx} y={ty} textAnchor="middle" dominantBaseline="central" className="fill-muted-foreground text-[9px] font-medium">{d}</text>
          })}
          <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="hsl(var(--primary))" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r="4" fill="hsl(var(--primary))" />
        </svg>
      </div>
      <div className="text-center -mt-1">
        <span className="text-lg font-semibold text-foreground">{speed} <span className="text-xs font-normal text-muted-foreground">km/h</span></span>
        <p className="text-xs text-muted-foreground">{direction}</p>
      </div>
    </GlassCard>
  )
}

function HumidityWidget({ value }: { value: number }) {
  const r = 42
  const circumference = 2 * Math.PI * r
  const offset = circumference - (value / 100) * circumference

  return (
    <GlassCard title="Humidity">
      <div className="relative w-[100px] h-[100px] flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle cx="50" cy="50" r={r} fill="none" stroke="hsl(var(--border))" strokeWidth="6" />
          <circle cx="50" cy="50" r={r} fill="none" stroke="hsl(var(--primary))" strokeWidth="6" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} className="transition-all duration-700" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-semibold text-foreground">{value}%</span>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">{value > 70 ? 'High' : value > 40 ? 'Comfortable' : 'Low'}</p>
    </GlassCard>
  )
}

function UVWidget({ value }: { value: number }) {
  const maxUV = 11
  const pct = Math.min(value / maxUV, 1)
  const startAngle = -180
  const sweep = 180
  const angle = startAngle + sweep * pct
  const r = 42
  const cx = 55
  const cy = 55
  const rad = (angle * Math.PI) / 180
  const dotX = cx + r * Math.cos(rad)
  const dotY = cy + r * Math.sin(rad)

  const getLabel = (v: number) => {
    if (v <= 2) return 'Low'
    if (v <= 5) return 'Moderate'
    if (v <= 7) return 'High'
    if (v <= 10) return 'Very High'
    return 'Extreme'
  }

  return (
    <GlassCard title="UV Index">
      <div className="relative w-[110px] h-[70px]">
        <svg viewBox="0 0 110 70" className="w-full h-full">
          <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="hsl(var(--border))" strokeWidth="6" strokeLinecap="round" />
          <defs>
            <linearGradient id="uvGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="33%" stopColor="#eab308" />
              <stop offset="66%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>
          <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="url(#uvGrad)" strokeWidth="6" strokeLinecap="round" />
          <circle cx={dotX} cy={dotY} r="5" fill="hsl(var(--foreground))" stroke="white" strokeWidth="2" />
        </svg>
      </div>
      <div className="text-center">
        <span className="text-2xl font-semibold text-foreground">{value}</span>
        <p className="text-xs text-muted-foreground">{getLabel(value)}</p>
      </div>
    </GlassCard>
  )
}

function PressureWidget({ value }: { value: number }) {
  const minP = 970
  const maxP = 1050
  const pct = Math.min(Math.max((value - minP) / (maxP - minP), 0), 1)
  const angle = -180 + 180 * pct
  const r = 42
  const cx = 55
  const cy = 55
  const rad = (angle * Math.PI) / 180
  const nx = cx + r * Math.cos(rad)
  const ny = cy + r * Math.sin(rad)

  return (
    <GlassCard title="Pressure">
      <div className="relative w-[110px] h-[70px]">
        <svg viewBox="0 0 110 70" className="w-full h-full">
          <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="hsl(var(--border))" strokeWidth="6" strokeLinecap="round" />
          <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="hsl(var(--accent))" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${pct * Math.PI * r} ${Math.PI * r}`} />
          <circle cx={nx} cy={ny} r="4" fill="hsl(var(--foreground))" stroke="white" strokeWidth="2" />
        </svg>
      </div>
      <div className="text-center">
        <span className="text-xl font-semibold text-foreground">{value}</span>
        <span className="text-xs text-muted-foreground ml-1">hPa</span>
      </div>
    </GlassCard>
  )
}

function VisibilityWidget({ value }: { value: number }) {
  const label = value >= 10 ? 'Good' : value >= 5 ? 'Moderate' : 'Poor'
  return (
    <GlassCard title="Visibility">
      <FiEye className="w-8 h-8 text-primary/70" />
      <span className="text-2xl font-semibold text-foreground">{value} <span className="text-sm font-normal text-muted-foreground">km</span></span>
      <p className="text-xs text-muted-foreground">{label} visibility</p>
    </GlassCard>
  )
}

function SunWidget({ sunrise, sunset }: { sunrise: string; sunset: string }) {
  const r = 42
  const cx = 55
  const cy = 55

  return (
    <GlassCard title="Sunrise & Sunset">
      <div className="relative w-[110px] h-[70px]">
        <svg viewBox="0 0 110 70" className="w-full h-full">
          <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="hsl(var(--border))" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx={cx} cy={cy - r + 5} r="6" fill="#f59e0b" />
        </svg>
      </div>
      <div className="flex items-center justify-between w-full px-2">
        <div className="flex items-center gap-1">
          <WiSunrise className="w-5 h-5 text-amber-500" />
          <span className="text-xs font-medium text-foreground">{sunrise}</span>
        </div>
        <div className="flex items-center gap-1">
          <WiSunset className="w-5 h-5 text-orange-500" />
          <span className="text-xs font-medium text-foreground">{sunset}</span>
        </div>
      </div>
    </GlassCard>
  )
}

export default function MetricWidgets(props: MetricWidgetsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
      <WindWidget speed={props.windSpeed} direction={props.windDirection} degree={props.windDegree} />
      <HumidityWidget value={props.humidity} />
      <UVWidget value={props.uvIndex} />
      <PressureWidget value={props.pressure} />
      <VisibilityWidget value={props.visibility} />
      <SunWidget sunrise={props.sunrise} sunset={props.sunset} />
    </div>
  )
}
