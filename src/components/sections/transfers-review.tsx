import { useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { ArrowRight, Check, RotateCcw } from 'lucide-react'

import { Section } from '@/components/finly-ui'
import { Button } from '@/components/ui/button'
import { cop } from '@/lib/utils'

const ease = [0.2, 0.8, 0.2, 1] as const

export function TransfersAndReview() {
  return (
    <Section aria-label="Transferencias y revisión" ruled className="grid gap-x-20 gap-y-20 lg:grid-cols-2">
      <TransferCard />
      <ReviewCard />
    </Section>
  )
}

/** Dos avisos (sale / entra) que se unen en una transferencia cuando la tarjeta entra en pantalla. */
function TransferCard() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const merged = inView || reduce

  return (
    <article className="flex flex-col">
      <h2 className="display max-w-[16ch] text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.06]">Tus transferencias no cuentan como gasto</h2>
      <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-mist">
        Cuando pasas plata de una cuenta tuya a otra llegan dos avisos: uno que sale y otro que entra. Finly los une en
        una sola transferencia, y tus gastos del mes quedan limpios.
      </p>

      <div ref={ref} className="relative mt-8 min-h-[190px] flex-1">
        <AnimatePresence mode="wait">
          {!merged ? (
            <motion.div key="split" exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35 }} className="grid gap-3">
              <Notice text="Enviaste $300.000 desde tu cuenta de ahorros." />
              <Notice text="Recibiste $300.000 en tu Nequi." />
            </motion.div>
          ) : (
            <motion.div
              key="merged"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease }}
              className="rounded-2xl border border-hair bg-surface p-5"
            >
              <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3">
                <Account label="Sale de" name="Bancolombia" />
                <ArrowRight className="size-6 shrink-0 self-center rotate-90 text-brass sm:rotate-0" aria-label="hacia" />
                <Account label="Entra a" name="Nequi" />
              </div>
              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="text-sm text-slate">Transferencia entre tus cuentas</span>
                <span className="display tabular text-3xl whitespace-nowrap">{cop(300_000)}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  )
}

function Notice({ text }: { text: string }) {
  return <div className="rounded-2xl border border-hair bg-surface-hi px-4 py-3.5 text-sm text-mist">{text}</div>
}

function Account({ label, name }: { label: string; name: string }) {
  return (
    <div className="min-w-[8rem] flex-1 rounded-xl bg-surface-hi px-4 py-3">
      <div className="text-xs text-slate">{label}</div>
      <div className="font-semibold">{name}</div>
    </div>
  )
}

type ReviewState = 'pending' | 'confirmed' | 'dismissed'

/** Un movimiento en Por revisar: se puede confirmar o descartar de verdad (y deshacer). */
function ReviewCard() {
  const [state, setState] = useState<ReviewState>('pending')

  return (
    <article className="flex flex-col">
      <h2 className="display max-w-[16ch] text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.06]">Lo dudoso te espera en Por revisar</h2>
      <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-mist">
        Finly no adivina. Si no reconoce la cuenta o el texto es confuso, te deja el movimiento listo para confirmar con
        un toque, y te dice por qué.
      </p>

      <div className="mt-8 flex-1" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {state === 'pending' ? (
            <motion.div
              key="pending"
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl bg-[#2b2a22] p-5"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-semibold">Rappi</span>
                <span className="tabular font-semibold">{cop(-54_300)}</span>
              </div>
              <div className="mt-1 text-sm text-[#d8c9a6]">No supe a qué cuenta corresponde</div>
              <label htmlFor="review-account" className="mt-4 block text-xs text-[#d8c9a6]">
                Cuenta
              </label>
              <select
                id="review-account"
                defaultValue="Nu"
                className="mt-1.5 h-11 w-full rounded-xl border border-[#4a4535] bg-ink px-3 text-[15px] text-foreground outline-none focus-visible:border-brass"
              >
                <option>Nu</option>
                <option>Bancolombia</option>
                <option>Nequi</option>
              </select>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Button onClick={() => setState('confirmed')}>Confirmar</Button>
                <Button variant="outline" className="border-[#4a4535]" onClick={() => setState('dismissed')}>
                  Descartar
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="flex items-center gap-4 rounded-2xl border border-hair bg-surface p-5"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-moss/15 text-moss">
                <Check className="size-5" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <div className="font-semibold">{state === 'confirmed' ? 'Movimiento guardado' : 'Descartado'}</div>
                <div className="text-sm text-slate">
                  {state === 'confirmed' ? 'Ya cuenta en tus gastos del mes.' : 'No se registró nada.'}
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setState('pending')}>
                <RotateCcw aria-hidden="true" />
                Deshacer
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  )
}
