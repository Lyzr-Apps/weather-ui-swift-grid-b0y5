'use client'

import { useState } from 'react'
import { FiPlus, FiX, FiMapPin, FiChevronLeft } from 'react-icons/fi'
import { WiDaySunny, WiCloudy, WiRain, WiDayCloudyHigh, WiSnow } from 'react-icons/wi'

interface SavedLocation {
  id: string
  city: string
  country: string
  temp: number
  condition: string
  high: number
  low: number
  icon: string
}

interface SavedLocationsProps {
  locations: SavedLocation[]
  activeLocationId: string
  onSelectLocation: (id: string) => void
  onAddLocation: (loc: SavedLocation) => void
  onRemoveLocation: (id: string) => void
  isOpen: boolean
  onToggle: () => void
}

const AVAILABLE_CITIES: SavedLocation[] = [
  { id: 'paris', city: 'Paris', country: 'France', temp: 14, condition: 'Cloudy', high: 17, low: 10, icon: 'cloudy' },
  { id: 'dubai', city: 'Dubai', country: 'UAE', temp: 35, condition: 'Sunny', high: 38, low: 28, icon: 'sunny' },
  { id: 'mumbai', city: 'Mumbai', country: 'India', temp: 31, condition: 'Partly Cloudy', high: 33, low: 26, icon: 'partly-cloudy' },
  { id: 'toronto', city: 'Toronto', country: 'Canada', temp: 2, condition: 'Snow', high: 4, low: -3, icon: 'snow' },
  { id: 'berlin', city: 'Berlin', country: 'Germany', temp: 8, condition: 'Rain', high: 10, low: 5, icon: 'rain' },
]

function getIcon(code: string) {
  const cls = "w-6 h-6"
  switch (code) {
    case 'sunny': return <WiDaySunny className={cls} />
    case 'cloudy': return <WiCloudy className={cls} />
    case 'partly-cloudy': return <WiDayCloudyHigh className={cls} />
    case 'rain': return <WiRain className={cls} />
    case 'snow': return <WiSnow className={cls} />
    default: return <WiDaySunny className={cls} />
  }
}

export default function SavedLocations({ locations, activeLocationId, onSelectLocation, onAddLocation, onRemoveLocation, isOpen, onToggle }: SavedLocationsProps) {
  const [showSearch, setShowSearch] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const items = Array.isArray(locations) ? locations : []
  const existingIds = new Set(items.map(l => l.id))
  const filteredCities = AVAILABLE_CITIES.filter(c => !existingIds.has(c.id) && c.city.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <>
      <div className={`fixed inset-y-0 left-0 z-40 w-72 backdrop-blur-[16px] bg-white/85 dark:bg-gray-900/90 border-r border-white/[0.18] shadow-xl transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col`}>
        <div className="p-4 border-b border-border/50 flex items-center justify-between">
          <h2 className="font-semibold text-foreground text-base tracking-tight" style={{ letterSpacing: '-0.01em' }}>Saved Locations</h2>
          <button onClick={onToggle} className="p-1.5 rounded-lg hover:bg-secondary transition-colors">
            <FiChevronLeft className="w-5 h-5 text-foreground/70" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {items.map(loc => (
            <button
              key={loc.id}
              onClick={() => onSelectLocation(loc.id)}
              className={`w-full text-left rounded-xl p-3 transition-all duration-200 group relative ${loc.id === activeLocationId ? 'bg-primary/10 ring-1 ring-primary/30' : 'hover:bg-secondary/60'}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                  <FiMapPin className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{loc.city}</p>
                    <p className="text-xs text-muted-foreground">{loc.country}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-foreground/70">{getIcon(loc.icon)}</span>
                  <span className="text-lg font-semibold text-foreground">{loc.temp}°</span>
                </div>
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-xs text-muted-foreground">{loc.condition}</span>
                <span className="text-xs text-muted-foreground">H:{loc.high}° L:{loc.low}°</span>
              </div>
              {loc.id !== activeLocationId && (
                <button
                  onClick={(e) => { e.stopPropagation(); onRemoveLocation(loc.id); }}
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 rounded-md hover:bg-destructive/10 transition-all"
                >
                  <FiX className="w-3.5 h-3.5 text-muted-foreground hover:text-destructive" />
                </button>
              )}
            </button>
          ))}
        </div>

        <div className="p-3 border-t border-border/50">
          {showSearch ? (
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Search city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-secondary/60 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
                autoFocus
              />
              <div className="max-h-[150px] overflow-y-auto space-y-1">
                {filteredCities.map(city => (
                  <button
                    key={city.id}
                    onClick={() => { onAddLocation(city); setShowSearch(false); setSearchQuery(''); }}
                    className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-secondary/60 transition-colors flex items-center justify-between"
                  >
                    <span className="text-foreground">{city.city}, {city.country}</span>
                    <span className="text-muted-foreground text-xs">{city.temp}°</span>
                  </button>
                ))}
                {filteredCities.length === 0 && (
                  <p className="text-xs text-muted-foreground text-center py-2">No cities found</p>
                )}
              </div>
              <button onClick={() => { setShowSearch(false); setSearchQuery(''); }} className="w-full text-xs text-muted-foreground hover:text-foreground transition-colors py-1">
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowSearch(true)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-dashed border-border hover:border-primary/40 hover:bg-primary/5 transition-all text-sm text-muted-foreground hover:text-primary"
            >
              <FiPlus className="w-4 h-4" />
              Add Location
            </button>
          )}
        </div>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-30 bg-black/20 backdrop-blur-sm lg:hidden" onClick={onToggle} />
      )}
    </>
  )
}
