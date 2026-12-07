import * as React from 'react'
import * as RechartsPrimitive from 'recharts'

import { cn } from '@/lib/utils'

/** Igual que el chart de shadcn/ui: cada serie declara etiqueta y color, y se expone como --color-<clave>. */
export type ChartConfig = Record<string, { label: string; color: string }>

const ChartContext = React.createContext<{ config: ChartConfig } | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)
  if (!context) throw new Error('useChart debe usarse dentro de <ChartContainer />')
  return context
}

function ChartContainer({
  id,
  className,
  children,
  config,
  ...props
}: React.ComponentProps<'div'> & {
  config: ChartConfig
  children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>['children']
}) {
  const uniqueId = React.useId()
  const chartId = `chart-${id ?? uniqueId.replace(/:/g, '')}`
  const vars = Object.fromEntries(
    Object.entries(config).map(([key, item]) => [`--color-${key}`, item.color]),
  ) as React.CSSProperties

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        data-chart={chartId}
        style={vars}
        className={cn(
          'flex aspect-video justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-slate [&_.recharts-cartesian-grid_line]:stroke-hair [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-surface-hi/60 [&_.recharts-surface]:outline-hidden',
          className,
        )}
        {...props}
      >
        <RechartsPrimitive.ResponsiveContainer>{children}</RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

const ChartTooltip = RechartsPrimitive.Tooltip

type TooltipItem = { dataKey?: string | number; name?: string | number; value?: number | string; color?: string }

function ChartTooltipContent({
  active,
  payload,
  label,
  formatter,
}: {
  active?: boolean
  payload?: TooltipItem[]
  label?: string | number
  formatter?: (value: number) => string
}) {
  const { config } = useChart()
  if (!active || !payload?.length) return null
  return (
    <div className="min-w-40 rounded-xl border border-hair bg-surface-hi px-3.5 py-3 text-sm shadow-xl">
      <div className="mb-2 font-medium text-foreground">{label}</div>
      <div className="flex flex-col gap-1.5">
        {payload.map((item) => {
          const key = String(item.dataKey ?? item.name)
          const entry = config[key]
          return (
            <div key={key} className="flex items-center gap-2">
              <span className="size-2.5 rounded-[3px]" style={{ background: entry?.color ?? item.color }} />
              <span className="flex-1 text-mist">{entry?.label ?? key}</span>
              <span className="tabular font-medium text-foreground">
                {formatter ? formatter(Number(item.value)) : item.value}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { ChartContainer, ChartTooltip, ChartTooltipContent }
