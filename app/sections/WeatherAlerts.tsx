'use client'

import { useState } from 'react'
import { FiAlertTriangle, FiX, FiChevronDown, FiChevronUp } from 'react-icons/fi'

interface WeatherAlert {
  id: string
  type: string
  severity: 'warning' | 'watch' | 'advisory'
  title: string
  description: string
  area: string
  startTime: string
  endTime: string
}

interface WeatherAlertsProps {
  alerts: WeatherAlert[]
}

function getSeverityColors(severity: string) {
  switch (severity) {
    case 'warning': return 'bg-red-500/15 border-red-500/30 text-red-700 dark:text-red-400'
    case 'watch': return 'bg-orange-500/15 border-orange-500/30 text-orange-700 dark:text-orange-400'
    case 'advisory': return 'bg-yellow-500/15 border-yellow-500/30 text-yellow-700 dark:text-yellow-400'
    default: return 'bg-yellow-500/15 border-yellow-500/30 text-yellow-700 dark:text-yellow-400'
  }
}

function getSeverityIconColor(severity: string) {
  switch (severity) {
    case 'warning': return 'text-red-500'
    case 'watch': return 'text-orange-500'
    case 'advisory': return 'text-yellow-500'
    default: return 'text-yellow-500'
  }
}

export default function WeatherAlerts({ alerts }: WeatherAlertsProps) {
  const items = Array.isArray(alerts) ? alerts : []
  const [dismissed, setDismissed] = useState<Set<string>>(new Set())
  const [expanded, setExpanded] = useState<Set<string>>(new Set())

  const visibleAlerts = items.filter(a => !dismissed.has(a.id))

  if (visibleAlerts.length === 0) return null

  const handleDismiss = (id: string) => {
    setDismissed(prev => new Set(prev).add(id))
  }

  const toggleExpand = (id: string) => {
    setExpanded(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="space-y-2">
      {visibleAlerts.map(alert => (
        <div
          key={alert.id}
          className={`rounded-[0.875rem] border p-3 transition-all duration-200 ${getSeverityColors(alert.severity)}`}
        >
          <div className="flex items-start gap-3">
            <FiAlertTriangle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${getSeverityIconColor(alert.severity)}`} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-semibold text-sm">{alert.title}</h4>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    onClick={() => toggleExpand(alert.id)}
                    className="p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                  >
                    {expanded.has(alert.id) ? <FiChevronUp className="w-4 h-4" /> : <FiChevronDown className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => handleDismiss(alert.id)}
                    className="p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                  >
                    <FiX className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-xs opacity-75 mt-0.5">{alert.area} | {alert.startTime} - {alert.endTime}</p>
              {expanded.has(alert.id) && (
                <p className="text-sm mt-2 opacity-85 leading-relaxed">{alert.description}</p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
