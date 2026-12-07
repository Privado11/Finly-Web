import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { Check, Landmark, ShieldOff, Wallet } from 'lucide-react'

import { DownloadButton, LedgerRow } from '@/components/finly-ui'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-titulo">
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 px-6 pt-14 pb-16 md:px-8 md:pt-24 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
        <h1 id="hero-titulo" className="display text-[clamp(3rem,7.2vw,5.6rem)] leading-[0.98] tracking-[-0.03em]">
          Tu banco te avisa.
          <br />
          Finly lo anota.
        </h1>
        <p className="max-w-[38ch] text-lg leading-relaxed text-mist md:text-[20px] md:leading-[1.55] lg:pb-2">
          Finly lee las notificaciones de tus bancos y billeteras, entiende cada compra, envío o pago y lo escribe en tu
          libreta. Tú solo confirmas lo que no tiene claro.
        </p>
        <div className="flex flex-wrap gap-3 lg:col-span-2">
          <DownloadButton size="lg" />
          <Button asChild variant="outline" size="lg">
            <a href="#como-funciona">Ver cómo funciona</a>
          </Button>
        </div>
      </div>
      <CaptureStage />
    </section>
  )
}

/* ───────────────────────── Escenario de captura ───────────────────────── */

type Verdict = 'expense' | 'income' | 'transfer' | 'discard'

type CaptureEvent = {
  app: string
  title: string
  text: string
  verdict: Verdict
  reason: string
  row?: { title: string; detail: string; amount: number; moved?: number }
}

/** Avisos de ejemplo. Los nombres de bancos aparecen solo como cuentas del usuario. */
const EVENTS: CaptureEvent[] = [
  {
    app: 'Tu banco',
    title: 'Compra aprobada',
    text: 'Compraste $186.450 en EXITO con tu tarjeta *4417.',
    verdict: 'expense',
    reason: 'Es una compra: va a Mercado',
    row: { title: 'Éxito', detail: 'Mercado, Bancolombia', amount: -186_450 },
  },
  {
    app: 'Tu banco',
    title: 'Código de verificación',
    text: 'Tu código para ingresar es 482913. No lo compartas.',
    verdict: 'discard',
    reason: 'Es un código: no sale de tu teléfono',
  },
  {
    app: 'Tu billetera',
    title: 'Te llegó plata',
    text: 'Recibiste $1.200.000 de ACME SAS en tu Nequi.',
    verdict: 'income',
    reason: 'Es un ingreso: va a Salario',
    row: { title: 'Acme SAS', detail: 'Salario, Nequi', amount: 1_200_000 },
  },
  {
    app: 'Tu tarjeta',
    title: 'Pago recurrente',
    text: 'Pagaste $38.900 a NETFLIX con tu tarjeta *8802.',
    verdict: 'expense',
    reason: 'Es un pago: va a Suscripciones',
    row: { title: 'Netflix', detail: 'Suscripciones, Nu', amount: -38_900 },
  },
  {
    app: 'Tu banco',
    title: 'Transferencia enviada',
    text: 'Enviaste $300.000 a tu cuenta Nequi.',
    verdict: 'transfer',
    reason: 'Es entre tus cuentas: no es un gasto',
    row: { title: 'De Bancolombia a Nequi', detail: 'Transferencia entre tus cuentas', amount: 0, moved: 300_000 },
  },
]

const TIMES = ['10:42', '10:51', '11:03', '11:20', '11:34']
const START_BALANCE = 12_450_300

type LedgerItem = {
  key: string
  time: string
  title: string
  detail: string
  amount: number
  moved?: number
  balance: number
  fresh?: boolean
}

const BASE_ROWS: LedgerItem[] = [
  { key: 'b1', time: '08:15', title: 'Taxi', detail: 'Taxi y apps, Efectivo', amount: -12_000, balance: START_BALANCE },
  { key: 'b2', time: 'Ayer', title: 'Tienda D1', detail: 'Mercado, Bancolombia', amount: -64_300, balance: START_BALANCE + 12_000 },
]

/** Fases de cada aviso: llega → Finly decide → se anota. */
const PHASE_MS = [1500, 1700, 2100]

function useStage() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.35 })
  const [tick, setTick] = useState(0)

  const total = EVENTS.length * 3
  const position = reduce ? total - 1 : tick % total
  const phase = position % 3

  useEffect(() => {
    if (reduce || !inView) return
    const id = setTimeout(() => setTick((t) => t + 1), PHASE_MS[tick % 3])
    return () => clearTimeout(id)
  }, [tick, inView, reduce])

  return { ref, eventIndex: Math.floor(position / 3), phase, cycle: reduce ? 0 : Math.floor(tick / total) }
}

/** Filas de la libreta hasta el aviso actual, con saldo corrido (la más reciente arriba). */
function ledgerUpTo(eventIndex: number, includeCurrent: boolean) {
  let balance = START_BALANCE
  const rows: LedgerItem[] = []
  const last = includeCurrent ? eventIndex : eventIndex - 1
  for (let i = 0; i <= last; i++) {
    const event = EVENTS[i]
    if (!event.row) continue
    balance += event.row.amount
    rows.unshift({ key: `e${i}`, time: TIMES[i], ...event.row, balance, fresh: i === eventIndex })
  }
  return [...rows, ...BASE_ROWS].slice(0, 4)
}

const ease = [0.2, 0.8, 0.2, 1] as const

function CaptureStage() {
  const { ref, eventIndex, phase, cycle } = useStage()
  const rows = ledgerUpTo(eventIndex, phase === 2)
  const recent = [eventIndex, eventIndex - 1, eventIndex - 2]
    .filter((i) => i >= 0)
    .map((index) => ({ event: EVENTS[index], index }))
  const decided = [eventIndex, eventIndex - 1, eventIndex - 2]
    .filter((i) => i >= 0 && (i < eventIndex || phase >= 1))
    .map((index) => ({ event: EVENTS[index], index }))

  return (
    <div id="como-funciona" ref={ref} className="border-y border-hair">
      <h2 className="sr-only">Cómo funciona</h2>
      <ol className="mx-auto grid max-w-6xl px-6 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)_minmax(0,1.2fr)]">
        {/* 1. Llega: el aviso actual arriba y los anteriores debajo, como en la cortina del teléfono */}
        <Lane n={1} title="Llega a tu teléfono" body="Solo de las apps que tú activaste.">
          <div className="flex min-h-[132px] flex-col gap-2.5 lg:min-h-[296px]">
            <AnimatePresence initial={false} mode="popLayout">
              {recent.map(({ event: e, index }) => {
                const current = index === eventIndex
                return (
                  <motion.div
                    key={`${cycle}-${index}`}
                    layout
                    initial={{ y: -28, opacity: 0 }}
                    animate={{ y: 0, opacity: current ? 1 : 0.4 }}
                    exit={{ opacity: 0, transition: { duration: 0.25 } }}
                    transition={{ duration: 0.55, ease }}
                    className={cn(
                      'rounded-2xl border p-4',
                      current
                        ? 'border-[#36414e] bg-surface-hi shadow-[0_16px_32px_rgba(0,0,0,0.35)]'
                        : 'hidden border-hair bg-surface lg:block',
                    )}
                  >
                    <div className="mb-1.5 flex items-center gap-2 text-xs text-mist">
                      <span className="inline-flex size-5 items-center justify-center rounded-md bg-sky">
                        {e.app === 'Tu banco' ? (
                          <Landmark className="size-3 text-ink" strokeWidth={2.5} aria-hidden="true" />
                        ) : (
                          <Wallet className="size-3 text-ink" strokeWidth={2.5} aria-hidden="true" />
                        )}
                      </span>
                      <span className="flex-1">{e.app}</span>
                      <span className="text-slate">{current ? 'ahora' : TIMES[index]}</span>
                    </div>
                    <div className="text-sm font-semibold">{e.title}</div>
                    {current && <div className="text-[13px] leading-snug text-mist">{e.text}</div>}
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </Lane>

        {/* 2. Decide: la decisión actual y las anteriores */}
        <Lane n={2} title="Finly decide" body="Los códigos y la publicidad se descartan ahí mismo.">
          <ul className="flex min-h-[72px] flex-col gap-3 lg:min-h-[296px]">
            {phase === 0 && (
              <li className="flex h-11 items-center gap-2.5 text-[15px] text-slate">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-brass opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-brass" />
                </span>
                Leyendo el aviso
              </li>
            )}
            <AnimatePresence initial={false}>
              {decided.map(({ event: e, index }) => {
                const current = index === eventIndex
                const discard = e.verdict === 'discard'
                return (
                  <motion.li
                    key={`${cycle}-${index}-v`}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: current ? 1 : 0.45, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease }}
                    className={cn(
                      'items-start gap-2.5 rounded-2xl border px-4 py-3 text-[15px] leading-snug',
                      current ? 'flex' : 'hidden lg:flex',
                      discard ? 'border-clay/45 text-clay' : 'border-brass/45 text-brass',
                    )}
                  >
                    {discard ? (
                      <ShieldOff className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    )}
                    {e.reason}
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </ul>
        </Lane>

        {/* 3. Libreta */}
        <Lane n={3} title="Queda en tu libreta" body="Con su categoría, su cuenta y tu saldo al día." last>
          <div className="min-h-[296px]">
            <AnimatePresence initial={false}>
              {rows.map((row) => (
                <motion.div
                  key={`${cycle}-${row.key}`}
                  layout
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="overflow-hidden"
                >
                  <LedgerRow
                    time={row.time}
                    title={row.title}
                    detail={row.detail}
                    amount={row.amount}
                    moved={row.moved}
                    balance={row.balance}
                    className={cn(row.fresh && phase === 2 && '-mx-3 rounded-xl border-b-transparent bg-brass/10 px-3')}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </Lane>
      </ol>
      <p className="mx-auto max-w-6xl px-6 pb-6 text-[13px] text-slate md:px-8">Avisos y cifras de ejemplo.</p>
    </div>
  )
}

function Lane({
  n,
  title,
  body,
  last,
  children,
}: {
  n: number
  title: string
  body: string
  last?: boolean
  children: ReactNode
}) {
  return (
    <li
      className={cn(
        'flex flex-col gap-6 border-hair py-10 lg:px-8 lg:first:pl-0 lg:last:pr-0',
        !last && 'border-b lg:border-r lg:border-b-0',
      )}
    >
      <div className="flex items-baseline gap-4">
        <span className="display text-[44px] leading-none text-brass" aria-hidden="true">
          {n}
        </span>
        <div>
          <h3 className="text-[17px] font-semibold">{title}</h3>
          <p className="text-[15px] text-slate">{body}</p>
        </div>
      </div>
      {children}
    </li>
  )
}
