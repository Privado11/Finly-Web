import { useState } from 'react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'

import { Section, SectionHeading } from '@/components/finly-ui'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { categories, months } from '@/lib/content'
import { cn, cop } from '@/lib/utils'

const flowConfig = {
  ingresos: { label: 'Ingresos', color: 'var(--moss)' },
  gastos: { label: 'Gastos', color: 'var(--clay)' },
} satisfies ChartConfig

const savingsConfig = {
  ahorro: { label: 'Te quedó', color: 'var(--brass)' },
} satisfies ChartConfig

const savings = months.map((m) => ({ month: m.month, ahorro: m.ingresos - m.gastos }))
const total = categories.reduce((sum, c) => sum + c.amount, 0)
const millions = (v: number) => `${(v / 1_000_000).toLocaleString('es-CO', { maximumFractionDigits: 1 })} M`

export function Charts() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <div className="border-y border-hair bg-ink-raised">
      <Section id="graficos" aria-labelledby="graficos-titulo">
        <SectionHeading
          id="graficos-titulo"
          title="Mira en qué se va, sin hacer cuentas"
          lead="Cada movimiento cae en su categoría y tus saldos se calculan al instante, también sin conexión."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Gastos por categoría */}
          <div className="rounded-[1.75rem] border border-hair bg-surface p-6 md:p-8">
            <h3 className="text-[17px] font-semibold">Gastos de diciembre</h3>
            <div className="display tabular mt-1 text-[2.75rem] leading-tight">{cop(total)}</div>

            <div className="mt-6 flex h-3.5 gap-1" aria-hidden="true">
              {categories.map((c, i) => (
                <span
                  key={c.key}
                  className={cn(
                    'h-full rounded-[3px] transition-opacity duration-200',
                    i === 0 && 'rounded-l-full',
                    i === categories.length - 1 && 'rounded-r-full',
                    active && active !== c.key && 'opacity-25',
                  )}
                  style={{ flexGrow: c.amount, background: c.color }}
                />
              ))}
            </div>

            <ul className="mt-6">
              {categories.map((c) => (
                <li
                  key={c.key}
                  onMouseEnter={() => setActive(c.key)}
                  onMouseLeave={() => setActive(null)}
                  className={cn(
                    'flex items-center gap-3 border-b border-hair/60 py-3 transition-opacity last:border-0',
                    active && active !== c.key && 'opacity-50',
                  )}
                >
                  <span className="size-2.5 rounded-[3px]" style={{ background: c.color }} aria-hidden="true" />
                  <span className="flex-1">{c.name}</span>
                  <span className="tabular w-12 text-right text-slate">{Math.round((c.amount / total) * 100)} %</span>
                  <span className="tabular w-28 text-right font-medium">{cop(c.amount)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Mes a mes */}
          <div className="flex flex-col rounded-[1.75rem] border border-hair bg-surface p-6 md:p-8">
            <Tabs defaultValue="flujo" className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="text-[17px] font-semibold">Mes a mes</h3>
                <TabsList aria-label="Tipo de gráfico">
                  <TabsTrigger value="flujo">Ingresos y gastos</TabsTrigger>
                  <TabsTrigger value="ahorro">Lo que te quedó</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="flujo" className="mt-6">
                <div className="mb-4 flex gap-5 text-sm text-mist">
                  {Object.values(flowConfig).map((s) => (
                    <span key={s.label} className="inline-flex items-center gap-2">
                      <span className="size-2.5 rounded-[3px]" style={{ background: s.color }} aria-hidden="true" />
                      {s.label}
                    </span>
                  ))}
                </div>
                <ChartContainer
                  config={flowConfig}
                  className="aspect-auto h-[300px] w-full"
                  role="img"
                  aria-label="Ingresos y gastos de julio a diciembre. Los ingresos rondan 5,2 millones y los gastos entre 3,6 y 4,4 millones; diciembre va en 2,1 millones."
                >
                  <BarChart data={months} barGap={4} margin={{ left: -8, right: 0, top: 4 }}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={10} />
                    <YAxis tickLine={false} axisLine={false} tickFormatter={millions} width={52} />
                    <ChartTooltip cursor={{ radius: 10 }} content={<ChartTooltipContent formatter={(v) => cop(v)} />} />
                    <Bar dataKey="ingresos" fill="var(--color-ingresos)" radius={[6, 6, 2, 2]} maxBarSize={28} />
                    <Bar dataKey="gastos" fill="var(--color-gastos)" radius={[6, 6, 2, 2]} maxBarSize={28} />
                  </BarChart>
                </ChartContainer>
              </TabsContent>

              <TabsContent value="ahorro" className="mt-6">
                <p className="mb-4 text-sm text-mist">Ingresos menos gastos de cada mes.</p>
                <ChartContainer
                  config={savingsConfig}
                  className="aspect-auto h-[300px] w-full"
                  role="img"
                  aria-label="Lo que quedó cada mes, entre 0,8 y 1,8 millones; en diciembre, en curso, van 3,1 millones."
                >
                  <AreaChart data={savings} margin={{ left: -8, right: 8, top: 8 }}>
                    <defs>
                      <linearGradient id="fill-ahorro" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--color-ahorro)" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="var(--color-ahorro)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={10} />
                    <YAxis tickLine={false} axisLine={false} tickFormatter={millions} width={52} />
                    <ChartTooltip content={<ChartTooltipContent formatter={(v) => cop(v)} />} />
                    <Area
                      dataKey="ahorro"
                      type="monotone"
                      stroke="var(--color-ahorro)"
                      strokeWidth={2.5}
                      fill="url(#fill-ahorro)"
                      dot={{ r: 3.5, fill: 'var(--color-ahorro)', strokeWidth: 0 }}
                      activeDot={{ r: 5 }}
                    />
                  </AreaChart>
                </ChartContainer>
              </TabsContent>
            </Tabs>
            <p className="mt-5 text-xs text-slate">Datos de ejemplo. Diciembre va en curso.</p>
          </div>
        </div>
      </Section>
    </div>
  )
}
