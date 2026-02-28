'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

interface PrecipChartItem {
  time: string
  chance: number
}

interface PrecipitationChartProps {
  data: PrecipChartItem[]
}

export default function PrecipitationChart({ data }: PrecipitationChartProps) {
  const items = Array.isArray(data) ? data : []

  return (
    <div className="rounded-[0.875rem] backdrop-blur-[16px] bg-white/75 dark:bg-gray-900/75 border border-white/[0.18] p-4 shadow-md">
      <h3 className="text-sm font-semibold text-foreground/80 uppercase tracking-wider mb-4 px-1" style={{ letterSpacing: '0.05em' }}>
        Rain Probability
      </h3>
      {items.length > 0 ? (
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={items} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 30%, 90%)" vertical={false} />
              <XAxis dataKey="time" tick={{ fontSize: 10, fill: 'hsl(210, 30%, 45%)' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: 'hsl(210, 30%, 45%)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(200, 35%, 98%)',
                  border: '1px solid hsl(210, 30%, 90%)',
                  borderRadius: '0.5rem',
                  fontSize: '12px',
                }}
                formatter={(value: number) => [`${value}%`, 'Rain Chance']}
              />
              <Bar dataKey="chance" radius={[4, 4, 0, 0]} maxBarSize={20}>
                {items.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.chance > 60 ? 'hsl(217, 91%, 50%)' : entry.chance > 30 ? 'hsl(217, 91%, 65%)' : 'hsl(217, 91%, 80%)'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="h-[200px] flex items-center justify-center text-muted-foreground text-sm">
          No precipitation data available
        </div>
      )}
    </div>
  )
}
