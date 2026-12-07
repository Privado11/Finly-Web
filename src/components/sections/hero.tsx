import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { ImageIcon, Landmark, Sparkles } from 'lucide-react'

import { DownloadButton, MovementRow } from '@/components/finly-ui'
import { Button } from '@/components/ui/button'
import { cop } from '@/lib/utils'

/** Pasos de la demostración: 0 calma · 1 llega el aviso · 2 Finly lo lee · 3 queda guardado. */
const STEP_MS = [1400, 1700, 1700, 3800]
const PURCHASE = 186_450
const START_BALANCE = 12_450_300
const START_SPENT = 1_943_950

function useDemoStep() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (reduce || !inView) return
    const id = setTimeout(() => setStep((s) => (s + 1) % 4), STEP_MS[step])
    return () => clearTimeout(id)
  }, [step, inView, reduce])

  return { ref, step: reduce ? 3 : step }
}

const ease = [0.2, 0.8, 0.2, 1] as const

export function Hero() {
  const { ref, step } = useDemoStep()
  const saved = step === 3

  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 pt-12 pb-24 md:px-8 md:pt-20 md:pb-32 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
            className="display text-[clamp(3rem,6.2vw,5.4rem)] leading-[0.98] tracking-[-0.028em]"
          >
            Tu banco te avisa.
            <br />
            Finly lo anota.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease }}
            className="mt-8 max-w-[36ch] text-lg leading-relaxed text-mist md:text-xl"
          >
            Finly lee las notificaciones de tus bancos y billeteras, entiende cada compra, envío o pago y lo registra en
            la cuenta correcta. Tú solo confirmas lo que no tiene claro.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <DownloadButton size="lg" />
            <Button asChild variant="outline" size="lg">
              <a href="#como-funciona">Ver cómo funciona</a>
            </Button>
          </motion.div>
          <p className="mt-7 text-sm text-slate">Funciona sin conexión y se sincroniza cuando vuelve la señal.</p>
        </div>

        <div ref={ref} className="relative flex justify-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,166,103,0.18),transparent_65%)]"
          />
          <PhoneDemo step={step} saved={saved} />
        </div>
      </div>
    </section>
  )
}

function PhoneDemo({ step, saved }: { step: number; saved: boolean }) {
  const balance = saved ? START_BALANCE - PURCHASE : START_BALANCE
  const spent = saved ? START_SPENT + PURCHASE : START_SPENT

  return (
    <figure className="relative m-0 w-[min(100%,340px)]">
      <div className="relative aspect-[340/700] rounded-[3rem] border border-hair bg-ink-deep p-3 shadow-[0_40px_80px_rgba(0,0,0,0.5)]">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[2.4rem] bg-ink px-5 pt-14 pb-5">
          <AnimatePresence>
            {(step === 1 || step === 2) && (
              <motion.div
                key="banner"
                initial={{ y: -140, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, ease }}
                className="absolute inset-x-3 top-3.5 z-10 rounded-[1.4rem] border border-[#36414e] bg-surface-hi/97 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.5)] backdrop-blur"
              >
                <div className="mb-1.5 flex items-center gap-2.5">
                  <span className="inline-flex size-[22px] items-center justify-center rounded-md bg-sky">
                    <Landmark className="size-3.5 text-ink" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className="flex-1 text-xs text-mist">Tu banco</span>
                  <span className="text-xs text-slate">ahora</span>
                </div>
                <div className="text-sm font-semibold">Compra aprobada</div>
                <div className="text-[13px] leading-snug text-mist">Compraste $186.450 en EXITO con tu tarjeta *4417.</div>
                <AnimatePresence>
                  {step === 2 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-2.5 flex items-center gap-2 border-t border-hair pt-2.5 text-xs text-brass">
                        <span className="relative flex size-2">
                          <span className="absolute inline-flex size-full animate-ping rounded-full bg-brass opacity-60" />
                          <span className="relative inline-flex size-2 rounded-full bg-brass" />
                        </span>
                        Finly la está leyendo
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="text-[13px] text-slate">Patrimonio</div>
          <AnimatedAmount value={balance} className="display tabular text-[2.4rem] leading-tight" />

          <div className="mt-4 flex gap-4 rounded-[1.25rem] border border-hair bg-surface p-4">
            <div className="flex-1">
              <div className="text-xs text-slate">Ingresos</div>
              <div className="display tabular text-xl text-moss">{cop(5_200_000)}</div>
            </div>
            <div className="flex-1">
              <div className="text-xs text-slate">Gastos</div>
              <AnimatedAmount value={spent} className="display tabular text-xl" />
            </div>
          </div>

          <div className="mt-6 mb-2 text-[13px] text-slate">Últimos movimientos</div>
          <AnimatePresence initial={false}>
            {saved && (
              <motion.div
                key="new"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.6, ease }}
                className="overflow-hidden"
              >
                <MovementRow
                  title="Éxito"
                  detail="Mercado, Bancolombia"
                  amount={-PURCHASE}
                  icon="cart"
                  tone="brass"
                  className="-mx-2.5 rounded-2xl bg-brass/10 px-2.5 py-2.5"
                />
              </motion.div>
            )}
          </AnimatePresence>
          <MovementRow title="Taxi" detail="Taxi y apps, Nequi" amount={-12_000} icon="car" tone="sky" className="py-2.5" />
          <MovementRow title="Nómina" detail="Salario, Bancolombia" amount={5_200_000} icon="up" tone="moss" className="py-2.5" />
          <MovementRow title="Streaming" detail="Suscripciones, Nu" amount={-38_900} icon="film" tone="rose" className="py-2.5" />

          <div className="mt-auto flex items-center gap-2.5 rounded-full bg-surface-hi px-4 py-3 text-[13px] text-slate" aria-hidden="true">
            <Sparkles className="size-4 shrink-0 text-brass" />
            <span className="flex-1 truncate">Ej. almuerzo 25 mil, taxi 12 mil</span>
            <ImageIcon className="size-4 shrink-0" />
          </div>
        </div>
      </div>
      <figcaption className="sr-only">
        Demostración: llega una notificación de compra por $186.450 y Finly la registra como un gasto de Mercado.
      </figcaption>
    </figure>
  )
}

/** Cifra que cuenta hacia el nuevo valor (sin animación si el sistema pide menos movimiento). */
function AnimatedAmount({ value, className }: { value: number; className?: string }) {
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(value)
  const from = useRef(value)

  useEffect(() => {
    if (reduce) return
    const start = performance.now()
    const origin = from.current
    let frame = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 700)
      const eased = 1 - Math.pow(1 - t, 3)
      setShown(origin + (value - origin) * eased)
      if (t < 1) frame = requestAnimationFrame(tick)
      else from.current = value
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value, reduce])

  return <div className={className}>{cop(reduce ? value : shown)}</div>
}
