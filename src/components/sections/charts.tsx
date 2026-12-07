import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'

import { Section, SectionHeading } from '@/components/finly-ui'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { categories, months } from '@/lib/content'
import { cop } from '@/lib/utils'

const flowConfig = {
  ingresos: { label: 'Ingresos', color: 'var(--moss)' },
  gastos: { label: 'Gastos', color: 'var(--clay)' },
} satisfies ChartConfig

const savingsConfig = {
  ahorro: { label: 'Te quedó', color: 'var(--brass)' },
} satisfies ChartConfig

const savings = months.map((m) => ({ month: m.month, ahorro: m.ingresos - m.gastos }))
const total = categories.reduce((sum, c) => sum + c.amount, 0)
const biggest = Math.max(...categories.map((c) => c.amount))
const millions = (v: number) => `${(v / 1_000_000).toLocaleString('es-CO', { maximumFractionDigits: 1 })} M`

export function Charts() {
  return (
    <Section id="graficos" aria-labelledby="graficos-titulo" ruled>
      <SectionHeading
        id="graficos-titulo"
        title="Mira en qué se va, sin hacer cuentas"
        lead="Cada movimiento cae en su categoría y tus saldos se calculan al instante, también sin conexión."
      />

      <div className="mt-16 grid gap-x-20 gap-y-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        {/* Por categoría: barras HTML, la más grande ocupa todo el ancho */}
        <div>
          <h3 className="text-[15px] text-slate">Gastos de diciembre</h3>
          <div className="display tabular mt-1 text-[clamp(2.75rem,5vw,4rem)] leading-none">{cop(total)}</div>
          <ul className="mt-10 flex flex-col gap-5">
            {categories.map((c) => (
              <li key={c.key}>
                <div className="flex items-baseline justify-between gap-4">
                  <span>{c.name}</span>
                  <span className="tabular text-mist">
                    <span className="mr-3 text-[13px] text-slate">{Math.round((c.amount / total) * 100)} %</span>
                    {cop(c.amount)}
                  </span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-surface" aria-hidden="true">
                  <div className="h-full rounded-full" style={{ width: `${(c.amount / biggest) * 100}%`, background: c.color }} />
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Mes a mes */}
        <Tabs defaultValue="flujo" className="gap-0">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-[15px] text-slate">Mes a mes</h3>
            <TabsList aria-label="Tipo de gráfico" className="bg-surface">
              <TabsTrigger value="flujo">Ingresos y gastos</TabsTrigger>
              <TabsTrigger value="ahorro">Lo que te quedó</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="flujo" className="mt-8">
            <div className="mb-5 flex gap-6 text-sm text-mist">
              {Object.values(flowConfig).map((s) => (
                <span key={s.label} className="inline-flex items-center gap-2">
                  <span className="size-2.5 rounded-full" style={{ background: s.color }} aria-hidden="true" />
                  {s.label}
                </span>
              ))}
            </div>
            <ChartContainer
              config={flowConfig}
              className="aspect-auto h-[320px] w-full"
              role="img"
              aria-label="Ingresos y gastos de julio a diciembre. Los ingresos rondan 5,2 millones y los gastos entre 3,6 y 4,4 millones; diciembre va en 2,1 millones."
            >
              <BarChart data={months} barGap={4} margin={{ left: -8, right: 0, top: 4 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={10} />
                <YAxis tickLine={false} axisLine={false} tickFormatter={millions} width={52} />
                <ChartTooltip cursor={{ radius: 10 }} content={<ChartTooltipContent formatter={(v) => cop(v)} />} />
                <Bar dataKey="ingresos" fill="var(--color-ingresos)" radius={[5, 5, 1, 1]} maxBarSize={26} />
                <Bar dataKey="gastos" fill="var(--color-gastos)" radius={[5, 5, 1, 1]} maxBarSize={26} />
              </BarChart>
            </ChartContainer>
          </TabsContent>

          <TabsContent value="ahorro" className="mt-8">
            <p className="mb-5 text-sm text-mist">Ingresos menos gastos de cada mes.</p>
            <ChartContainer
              config={savingsConfig}
              className="aspect-auto h-[320px] w-full"
              role="img"
              aria-label="Lo que quedó cada mes, entre 0,8 y 1,8 millones; en diciembre, en curso, van 3,1 millones."
            >
              <AreaChart data={savings} margin={{ left: -8, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="fill-ahorro" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-ahorro)" stopOpacity={0.28} />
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
          <p className="mt-6 text-[13px] text-slate">Datos de ejemplo. Diciembre va en curso.</p>
        </Tabs>
      </div>
    </Section>
  )
}
