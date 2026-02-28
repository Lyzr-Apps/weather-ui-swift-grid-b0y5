'use client'

import { WiDaySunny, WiCloudy, WiRain, WiSnow, WiDayCloudyHigh, WiNightClear, WiThunderstorm } from 'react-icons/wi'

interface HourlyItem {
  time: string
  temp: number
  condition: string
  icon: string
  isNow?: boolean
}

interface HourlyForecastProps {
  hourly: HourlyItem[]
}

function getIcon(code: string) {
  const cls = "w-7 h-7"
  switch (code) {
    case 'sunny': return <WiDaySunny className={cls} />
    case 'cloudy': return <WiCloudy className={cls} />
    case 'partly-cloudy': return <WiDayCloudyHigh className={cls} />
    case 'rain': return <WiRain className={cls} />
    case 'snow': return <WiSnow className={cls} />
    case 'night-clear': return <WiNightClear className={cls} />
    case 'thunderstorm': return <WiThunderstorm className={cls} />
    default: return <WiDaySunny className={cls} />
  }
}

export default function HourlyForecast({ hourly }: HourlyForecastProps) {
  const items = Array.isArray(hourly) ? hourly : []

  return (
    <div className="rounded-[0.875rem] backdrop-blur-[16px] bg-white/75 dark:bg-gray-900/75 border border-white/[0.18] p-4 shadow-md">
      <h3 className="text-sm font-semibold text-foreground/80 uppercase tracking-wider mb-3 px-1" style={{ letterSpacing: '0.05em' }}>
        Hourly Forecast
      </h3>
      <div className="flex gap-2 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
        {items.map((item, idx) => (
          <div
            key={idx}
            className={`flex-shrink-0 snap-center flex flex-col items-center gap-1.5 py-3 px-3 rounded-xl transition-all duration-200 min-w-[68px] ${item.isNow ? 'bg-primary/15 ring-2 ring-primary/40 shadow-sm' : 'hover:bg-secondary/50'}`}
          >
            <span className={`text-xs font-medium ${item.isNow ? 'text-primary font-semibold' : 'text-muted-foreground'}`}>
              {item.isNow ? 'Now' : item.time}
            </span>
            <span className="text-foreground/80">
              {getIcon(item.icon)}
            </span>
            <span className="text-sm font-semibold text-foreground">{item.temp}°</span>
          </div>
        ))}
      </div>
    </div>
  )
}
