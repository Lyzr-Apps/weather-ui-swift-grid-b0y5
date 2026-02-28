'use client'

import React, { useState, useEffect } from 'react'
import { FiSearch, FiSun, FiMoon, FiBell, FiMenu } from 'react-icons/fi'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'

import WeatherHero from './sections/WeatherHero'
import HourlyForecast from './sections/HourlyForecast'
import DailyForecast from './sections/DailyForecast'
import MetricWidgets from './sections/MetricWidgets'
import PrecipitationChart from './sections/PrecipitationChart'
import SavedLocations from './sections/SavedLocations'
import ChatPanel from './sections/ChatPanel'
import WeatherAlerts from './sections/WeatherAlerts'

// --- TYPES ---
interface WeatherData {
  location: string; country: string; temp: number; feelsLike: number; high: number; low: number
  condition: string; conditionCode: string; humidity: number; windSpeed: number; windDirection: string
  windDegree: number; pressure: number; visibility: number; uvIndex: number; sunrise: string; sunset: string
  hourly: { time: string; temp: number; condition: string; icon: string; isNow?: boolean }[]
  daily: { day: string; high: number; low: number; condition: string; icon: string; rainChance: number }[]
  alerts: { id: string; type: string; severity: 'warning' | 'watch' | 'advisory'; title: string; description: string; area: string; startTime: string; endTime: string }[]
}
interface SavedLocation { id: string; city: string; country: string; temp: number; condition: string; high: number; low: number; icon: string }

// --- MOCK DATA ---
function getSFData(): WeatherData {
  return {
    location: 'San Francisco', country: 'US', temp: 18, feelsLike: 16, high: 22, low: 13,
    condition: 'Partly Cloudy', conditionCode: 'partly-cloudy', humidity: 72, windSpeed: 15,
    windDirection: 'NNW', windDegree: 340, pressure: 1013, visibility: 16, uvIndex: 5,
    sunrise: '6:42 AM', sunset: '6:18 PM',
    hourly: [
      { time: '12 PM', temp: 18, condition: 'Partly Cloudy', icon: 'partly-cloudy', isNow: true },
      { time: '1 PM', temp: 19, condition: 'Partly Cloudy', icon: 'partly-cloudy' },
      { time: '2 PM', temp: 20, condition: 'Sunny', icon: 'sunny' },
      { time: '3 PM', temp: 21, condition: 'Sunny', icon: 'sunny' },
      { time: '4 PM', temp: 22, condition: 'Sunny', icon: 'sunny' },
      { time: '5 PM', temp: 21, condition: 'Partly Cloudy', icon: 'partly-cloudy' },
      { time: '6 PM', temp: 19, condition: 'Cloudy', icon: 'cloudy' },
      { time: '7 PM', temp: 17, condition: 'Cloudy', icon: 'cloudy' },
      { time: '8 PM', temp: 16, condition: 'Night Clear', icon: 'night-clear' },
      { time: '9 PM', temp: 15, condition: 'Night Clear', icon: 'night-clear' },
      { time: '10 PM', temp: 15, condition: 'Night Clear', icon: 'night-clear' },
      { time: '11 PM', temp: 14, condition: 'Night Clear', icon: 'night-clear' },
      { time: '12 AM', temp: 14, condition: 'Night Clear', icon: 'night-clear' },
      { time: '1 AM', temp: 13, condition: 'Night Clear', icon: 'night-clear' },
      { time: '2 AM', temp: 13, condition: 'Night Clear', icon: 'night-clear' },
      { time: '3 AM', temp: 13, condition: 'Night Clear', icon: 'night-clear' },
      { time: '4 AM', temp: 13, condition: 'Night Clear', icon: 'night-clear' },
      { time: '5 AM', temp: 14, condition: 'Night Clear', icon: 'night-clear' },
      { time: '6 AM', temp: 14, condition: 'Cloudy', icon: 'cloudy' },
      { time: '7 AM', temp: 15, condition: 'Cloudy', icon: 'cloudy' },
      { time: '8 AM', temp: 15, condition: 'Partly Cloudy', icon: 'partly-cloudy' },
      { time: '9 AM', temp: 16, condition: 'Partly Cloudy', icon: 'partly-cloudy' },
      { time: '10 AM', temp: 17, condition: 'Partly Cloudy', icon: 'partly-cloudy' },
      { time: '11 AM', temp: 18, condition: 'Sunny', icon: 'sunny' },
    ],
    daily: [
      { day: 'Today', high: 22, low: 13, condition: 'Partly Cloudy', icon: 'partly-cloudy', rainChance: 10 },
      { day: 'Wed', high: 24, low: 14, condition: 'Sunny', icon: 'sunny', rainChance: 0 },
      { day: 'Thu', high: 21, low: 13, condition: 'Cloudy', icon: 'cloudy', rainChance: 25 },
      { day: 'Fri', high: 19, low: 12, condition: 'Rain', icon: 'rain', rainChance: 70 },
      { day: 'Sat', high: 18, low: 11, condition: 'Rain', icon: 'rain', rainChance: 80 },
      { day: 'Sun', high: 20, low: 12, condition: 'Partly Cloudy', icon: 'partly-cloudy', rainChance: 30 },
      { day: 'Mon', high: 23, low: 14, condition: 'Sunny', icon: 'sunny', rainChance: 5 },
      { day: 'Tue', high: 25, low: 15, condition: 'Sunny', icon: 'sunny', rainChance: 0 },
      { day: 'Wed', high: 24, low: 14, condition: 'Partly Cloudy', icon: 'partly-cloudy', rainChance: 15 },
      { day: 'Thu', high: 22, low: 13, condition: 'Cloudy', icon: 'cloudy', rainChance: 40 },
    ],
    alerts: [
      { id: 'a1', type: 'Wind Advisory', severity: 'advisory', title: 'Wind Advisory', description: 'Winds of 25-35 mph with gusts up to 50 mph expected in the coastal areas of San Francisco. Secure loose outdoor items and use caution when driving.', area: 'San Francisco Bay Area', startTime: 'Today 2 PM', endTime: 'Tomorrow 6 AM' },
    ],
  }
}

const MOCK_LOCATIONS: SavedLocation[] = [
  { id: 'sf', city: 'San Francisco', country: 'US', temp: 18, condition: 'Partly Cloudy', high: 22, low: 13, icon: 'partly-cloudy' },
  { id: 'tokyo', city: 'Tokyo', country: 'Japan', temp: 26, condition: 'Sunny', high: 29, low: 22, icon: 'sunny' },
  { id: 'london', city: 'London', country: 'UK', temp: 12, condition: 'Cloudy', high: 14, low: 9, icon: 'cloudy' },
  { id: 'nyc', city: 'New York', country: 'US', temp: 22, condition: 'Sunny', high: 25, low: 17, icon: 'sunny' },
  { id: 'sydney', city: 'Sydney', country: 'Australia', temp: 20, condition: 'Rain', high: 22, low: 16, icon: 'rain' },
]

function getPrecipData() {
  return [
    { time: '12PM', chance: 10 }, { time: '1PM', chance: 15 }, { time: '2PM', chance: 5 },
    { time: '3PM', chance: 5 }, { time: '4PM', chance: 10 }, { time: '5PM', chance: 20 },
    { time: '6PM', chance: 30 }, { time: '7PM', chance: 35 }, { time: '8PM', chance: 25 },
    { time: '9PM', chance: 20 }, { time: '10PM', chance: 15 }, { time: '11PM', chance: 10 },
    { time: '12AM', chance: 10 }, { time: '1AM', chance: 15 }, { time: '2AM', chance: 20 },
    { time: '3AM', chance: 25 }, { time: '4AM', chance: 30 }, { time: '5AM', chance: 35 },
    { time: '6AM', chance: 40 }, { time: '7AM', chance: 45 }, { time: '8AM', chance: 50 },
    { time: '9AM', chance: 40 }, { time: '10AM', chance: 30 }, { time: '11AM', chance: 20 },
  ]
}

// --- ERROR BOUNDARY ---
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean; error: string }> {
  constructor(props: { children: React.ReactNode }) { super(props); this.state = { hasError: false, error: '' } }
  static getDerivedStateFromError(error: Error) { return { hasError: true, error: error.message } }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-muted-foreground mb-4 text-sm">{this.state.error}</p>
            <button onClick={() => this.setState({ hasError: false, error: '' })} className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm">Try again</button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

// --- PAGE ---
export default function Page() {
  const [darkMode, setDarkMode] = useState(false)
  const [sampleData, setSampleData] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null)
  const [locations, setLocations] = useState<SavedLocation[]>([])
  const [activeLocationId, setActiveLocationId] = useState('sf')
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [lastUpdated, setLastUpdated] = useState('')

  useEffect(() => {
    const now = new Date()
    setLastUpdated(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
  }, [])

  useEffect(() => {
    if (darkMode) { document.documentElement.classList.add('dark') }
    else { document.documentElement.classList.remove('dark') }
  }, [darkMode])

  useEffect(() => {
    if (sampleData) {
      setWeather(getSFData())
      setLocations(MOCK_LOCATIONS)
    } else {
      setWeather(null)
      setLocations([])
    }
  }, [sampleData])

  const handleSelectLocation = (id: string) => {
    setActiveLocationId(id)
    if (sampleData) setWeather(getSFData())
  }

  const handleAddLocation = (loc: SavedLocation) => {
    setLocations(prev => [...prev, loc])
  }

  const handleRemoveLocation = (id: string) => {
    setLocations(prev => prev.filter(l => l.id !== id))
  }

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      if (sampleData) setWeather(getSFData())
      setSearchQuery('')
    }
  }

  const alertCount = Array.isArray(weather?.alerts) ? weather.alerts.length : 0

  const lightBg = 'linear-gradient(135deg, hsl(220 60% 95%) 0%, hsl(250 50% 94%) 35%, hsl(200 55% 94%) 70%, hsl(180 45% 93%) 100%)'
  const darkBg = 'linear-gradient(135deg, hsl(220 40% 8%) 0%, hsl(250 30% 10%) 35%, hsl(200 35% 10%) 70%, hsl(220 30% 8%) 100%)'

  return (
    <ErrorBoundary>
      <div className="min-h-screen text-foreground transition-colors duration-300" style={{ background: darkMode ? darkBg : lightBg, fontFamily: 'system-ui, -apple-system, sans-serif', letterSpacing: '-0.01em', lineHeight: '1.55' }}>
        <SavedLocations locations={locations} activeLocationId={activeLocationId} onSelectLocation={handleSelectLocation} onAddLocation={handleAddLocation} onRemoveLocation={handleRemoveLocation} isOpen={sidebarOpen} onToggle={() => setSidebarOpen(p => !p)} />

        <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-72' : ''}`}>
          {/* HEADER */}
          <header className="sticky top-0 z-20 backdrop-blur-[16px] bg-white/60 dark:bg-gray-900/60 border-b border-white/[0.18]">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
              <button onClick={() => setSidebarOpen(p => !p)} className="p-2 rounded-lg hover:bg-secondary transition-colors">
                <FiMenu className="w-5 h-5 text-foreground/70" />
              </button>
              <h1 className="text-lg font-semibold text-foreground tracking-tight whitespace-nowrap" style={{ letterSpacing: '-0.02em' }}>WeatherNow</h1>
              <div className="flex-1 max-w-md mx-auto relative hidden sm:block">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input type="text" placeholder="Search location..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} onKeyDown={handleSearch} className="w-full pl-9 pr-4 py-2 text-sm rounded-xl bg-secondary/60 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50" />
              </div>
              <div className="flex items-center gap-2 ml-auto">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground hidden sm:inline">Sample Data</span>
                  <Switch checked={sampleData} onCheckedChange={setSampleData} />
                </div>
                <button className="relative p-2 rounded-lg hover:bg-secondary transition-colors">
                  <FiBell className="w-5 h-5 text-foreground/70" />
                  {alertCount > 0 && sampleData && (
                    <Badge className="absolute -top-0.5 -right-0.5 h-4 min-w-[16px] flex items-center justify-center p-0 text-[10px] bg-destructive text-destructive-foreground">{alertCount}</Badge>
                  )}
                </button>
                <button onClick={() => setDarkMode(p => !p)} className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  {darkMode ? <FiSun className="w-5 h-5 text-foreground/70" /> : <FiMoon className="w-5 h-5 text-foreground/70" />}
                </button>
              </div>
            </div>
          </header>

          {/* MAIN CONTENT */}
          <main className="max-w-6xl mx-auto px-4 py-6 space-y-4">
            {sampleData && weather ? (
              <>
                <WeatherAlerts alerts={weather.alerts} />
                <WeatherHero weather={weather} lastUpdated={lastUpdated} />
                <HourlyForecast hourly={weather.hourly} />
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
                  <div className="lg:col-span-2">
                    <DailyForecast daily={weather.daily} />
                  </div>
                  <div className="lg:col-span-3">
                    <MetricWidgets windSpeed={weather.windSpeed} windDirection={weather.windDirection} windDegree={weather.windDegree} humidity={weather.humidity} uvIndex={weather.uvIndex} pressure={weather.pressure} visibility={weather.visibility} sunrise={weather.sunrise} sunset={weather.sunset} />
                  </div>
                </div>
                <PrecipitationChart data={getPrecipData()} />
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <FiSearch className="w-10 h-10 text-primary/50" />
                </div>
                <h2 className="text-2xl font-semibold text-foreground mb-2 tracking-tight">Welcome to WeatherNow</h2>
                <p className="text-muted-foreground text-sm max-w-md mb-6 leading-relaxed">Get detailed weather forecasts, hourly predictions, and real-time alerts. Toggle Sample Data to explore the dashboard, or chat with the Weather Assistant.</p>
                <button onClick={() => setSampleData(true)} className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors shadow-md shadow-primary/20">Load Sample Data</button>
              </div>
            )}

            {/* AGENT STATUS */}
            <div className="rounded-[0.875rem] backdrop-blur-[16px] bg-white/75 dark:bg-gray-900/75 border border-white/[0.18] p-4 shadow-md">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3" style={{ letterSpacing: '0.05em' }}>Agent Status</h3>
              <div className="flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${activeAgentId ? 'bg-green-500 animate-pulse' : 'bg-muted-foreground/30'}`} />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">Weather Assistant Agent</p>
                  <p className="text-xs text-muted-foreground truncate">ID: 69a2e763944ebcd883b3b333 | {activeAgentId ? 'Processing...' : 'Ready'}</p>
                </div>
              </div>
            </div>
          </main>
        </div>

        <ChatPanel activeAgentId={activeAgentId} onAgentActivity={setActiveAgentId} />
      </div>
    </ErrorBoundary>
  )
}
