'use client'

import { WiDaySunny, WiCloudy, WiRain, WiSnow, WiDayCloudyHigh, WiThunderstorm, WiRainMix } from 'react-icons/wi'
import { FiDroplet } from 'react-icons/fi'

interface DailyItem {
  day: string
  high: number
  low: number
  condition: string
  icon: string
  rainChance: number
}

interface DailyForecastProps {
  daily: DailyItem[]
}

function getIcon(code: string) {
  const cls = "w-7 h-7"
  switch (code) {
    case 'sunny': return <WiDaySunny className={cls} />
    case 'cloudy': return <WiCloudy className={cls} />
    case 'partly-cloudy': return <WiDayCloudyHigh className={cls} />
    case 'rain': return <WiRain className={cls} />
    case 'snow': return <WiSnow className={cls} />
    case 'thunderstorm': return <WiThunderstorm className={cls} />
    case 'rain-mix': return <WiRainMix className={cls} />
    default: return <WiDaySunny className={cls} />
  }
}

export default function DailyForecast({ daily }: DailyForecastProps) {
  const items = Array.isArray(daily) ? daily : []
  const allTemps = items.flatMap(d => [d.high, d.low])
  const minTemp = allTemps.length > 0 ? Math.min(...allTemps) : 0
  const maxTemp = allTemps.length > 0 ? Math.max(...allTemps) : 30
  const range = maxTemp - minTemp || 1

  return (
    <div className="rounded-[0.875rem] backdrop-blur-[16px] bg-white/75 dark:bg-gray-900/75 border border-white/[0.18] p-4 shadow-md">
      <h3 className="text-sm font-semibold text-foreground/80 uppercase tracking-wider mb-3 px-1" style={{ letterSpacing: '0.05em' }}>
        10-Day Forecast
      </h3>
      <div className="divide-y divide-border/50">
        {items.map((item, idx) => {
          const lowPct = ((item.low - minTemp) / range) * 100
          const highPct = ((item.high - minTemp) / range) * 100
          return (
            <div key={idx} className="flex items-center gap-3 py-2.5 px-1">
              <span className="w-16 text-sm font-medium text-foreground truncate">
                {idx === 0 ? 'Today' : item.day}
              </span>
              <span className="text-foreground/70 flex-shrink-0">{getIcon(item.icon)}</span>
              {item.rainChance > 0 && (
                <span className="flex items-center gap-0.5 text-xs text-blue-500 dark:text-blue-400 w-10 flex-shrink-0">
                  <FiDroplet className="w-3 h-3" />
                  {item.rainChance}%
                </span>
              )}
              {item.rainChance <= 0 && <span className="w-10 flex-shrink-0" />}
              <span className="text-sm text-muted-foreground w-8 text-right flex-shrink-0">{item.low}°</span>
              <div className="flex-1 h-1.5 bg-secondary rounded-full relative mx-1 min-w-[60px]">
                <div
                  className="absolute h-full rounded-full bg-gradient-to-r from-blue-400 via-green-400 to-orange-400"
                  style={{ left: `${lowPct}%`, right: `${100 - highPct}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-foreground w-8 flex-shrink-0">{item.high}°</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
