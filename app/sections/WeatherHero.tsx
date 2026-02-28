'use client'

import { WiDaySunny, WiCloudy, WiRain, WiSnow, WiThunderstorm, WiDayCloudyHigh, WiFog, WiNightClear } from 'react-icons/wi'
import { FiMapPin } from 'react-icons/fi'

interface WeatherData {
  location: string
  country: string
  temp: number
  feelsLike: number
  high: number
  low: number
  condition: string
  conditionCode: string
  humidity: number
  windSpeed: number
  windDirection: string
}

interface WeatherHeroProps {
  weather: WeatherData | null
  lastUpdated: string
}

function getWeatherIcon(code: string, size: number = 80) {
  const cls = `w-[${size}px] h-[${size}px]`
  switch (code) {
    case 'sunny': return <WiDaySunny className={cls} />
    case 'cloudy': return <WiCloudy className={cls} />
    case 'partly-cloudy': return <WiDayCloudyHigh className={cls} />
    case 'rain': return <WiRain className={cls} />
    case 'snow': return <WiSnow className={cls} />
    case 'thunderstorm': return <WiThunderstorm className={cls} />
    case 'fog': return <WiFog className={cls} />
    case 'night-clear': return <WiNightClear className={cls} />
    default: return <WiDaySunny className={cls} />
  }
}

function getGradient(code: string) {
  switch (code) {
    case 'sunny': return 'from-amber-400 via-orange-400 to-yellow-300'
    case 'cloudy': return 'from-slate-400 via-blue-300 to-gray-400'
    case 'partly-cloudy': return 'from-blue-400 via-sky-300 to-amber-200'
    case 'rain': return 'from-blue-600 via-indigo-500 to-blue-400'
    case 'snow': return 'from-blue-200 via-slate-200 to-white'
    case 'thunderstorm': return 'from-gray-700 via-indigo-600 to-purple-500'
    case 'fog': return 'from-gray-400 via-gray-300 to-gray-200'
    case 'night-clear': return 'from-indigo-800 via-blue-900 to-purple-800'
    default: return 'from-blue-400 via-sky-300 to-amber-200'
  }
}

export default function WeatherHero({ weather, lastUpdated }: WeatherHeroProps) {
  if (!weather) {
    return (
      <div className="rounded-[0.875rem] backdrop-blur-[16px] bg-white/75 dark:bg-gray-900/75 border border-white/[0.18] p-8 animate-pulse">
        <div className="h-8 bg-muted rounded w-1/3 mb-4" />
        <div className="h-16 bg-muted rounded w-1/4 mb-2" />
        <div className="h-4 bg-muted rounded w-1/2" />
      </div>
    )
  }

  const gradient = getGradient(weather.conditionCode)

  return (
    <div className={`relative overflow-hidden rounded-[0.875rem] bg-gradient-to-br ${gradient} p-6 md:p-8 shadow-xl`}>
      <div className="absolute inset-0 backdrop-blur-[2px] bg-white/10" />
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <FiMapPin className="w-4 h-4 text-white/90" />
            <h2 className="text-lg md:text-xl font-semibold text-white/95 tracking-tight" style={{ letterSpacing: '-0.01em' }}>
              {weather.location}, {weather.country}
            </h2>
          </div>
          <div className="flex items-end gap-3 mb-2">
            <span className="text-6xl md:text-7xl font-semibold text-white leading-none tracking-tight" style={{ letterSpacing: '-0.02em' }}>
              {weather.temp}°
            </span>
            <span className="text-lg text-white/80 mb-2 font-medium">C</span>
          </div>
          <p className="text-white/85 text-base font-medium mb-1">{weather.condition}</p>
          <div className="flex items-center gap-4 text-sm text-white/75">
            <span>Feels like {weather.feelsLike}°</span>
            <span className="w-1 h-1 rounded-full bg-white/50" />
            <span>H: {weather.high}°</span>
            <span>L: {weather.low}°</span>
          </div>
        </div>
        <div className="text-white/90 flex-shrink-0">
          <div className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
            {getWeatherIcon(weather.conditionCode, 96)}
          </div>
        </div>
      </div>
      <div className="relative z-10 mt-4 pt-3 border-t border-white/20">
        <p className="text-xs text-white/60">Last updated: {lastUpdated}</p>
      </div>
    </div>
  )
}
