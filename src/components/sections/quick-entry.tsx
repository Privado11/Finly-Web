import { useMemo, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ImageIcon, Sparkles } from 'lucide-react'

import { MovementRow, Section, SectionHeading } from '@/components/finly-ui'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { quickParse } from '@/lib/quick-parse'

const examples = [
  'almuerzo 25 mil nequi, taxi 12 mil',
  'mercado en el D1 86.400 con tarjeta',
  'me pagaron la quincena 2 millones bancolombia',
]

export function QuickEntry() {
  const [text, setText] = useState(examples[0])
  const [submitted, setSubmitted] = useState(examples[0])
  const items = useMemo(() => quickParse(submitted), [submitted])

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    setSubmitted(text)
  }

  const pickExample = (example: string) => {
    setText(example)
    setSubmitted(example)
  }

  return (
    <Section id="escribe" aria-labelledby="escribe-titulo" className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <SectionHeading
          id="escribe-titulo"
          title="Escribe como hablas"
          lead="Para el efectivo o lo que no avisa ningún banco, escribe una frase. Finly separa cada gasto, entiende «25 mil» y elige la cuenta que mencionas."
        />
        <div className="mt-10 flex max-w-md gap-4 rounded-2xl border border-hair p-5">
          <ImageIcon className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" />
          <p className="text-mist">
            ¿Tienes un comprobante? Compártelo con Finly desde la galería: el texto se lee en tu teléfono y la imagen
            nunca sale de él.
          </p>
        </div>
      </div>

      <div className="rounded-[1.75rem] border border-hair bg-surface p-5 md:p-7">
        <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
          <label htmlFor="quick" className="sr-only">
            Escribe tus movimientos
          </label>
          <div className="relative flex-1">
            <Sparkles className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-brass" aria-hidden="true" />
            <Input
              id="quick"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Ej. almuerzo 25 mil, taxi 12 mil"
              className="pl-12"
              autoComplete="off"
            />
          </div>
          <Button type="submit" size="lg" className="h-12">
            Anotar
          </Button>
        </form>

        <div className="mt-4 flex flex-wrap gap-2" aria-label="Ejemplos">
          {examples.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => pickExample(example)}
              className="min-h-9 rounded-full border border-hair px-3.5 py-1.5 text-left text-sm text-mist transition-colors hover:border-slate hover:text-foreground aria-pressed:border-brass aria-pressed:text-foreground"
              aria-pressed={submitted === example}
            >
              {example}
            </button>
          ))}
        </div>

        <div className="mt-7 mb-3 text-sm text-slate" aria-live="polite">
          {items.length === 0
            ? 'No encontré un monto. Prueba con algo como «taxi 12 mil».'
            : items.length === 1
              ? 'Se guardaría 1 movimiento'
              : `Se guardarían ${items.length} movimientos`}
        </div>
        <ul className="flex flex-col gap-2.5">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((item) => (
              <motion.li
                key={`${submitted}-${item.id}`}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="rounded-2xl bg-ink px-4 py-3.5"
              >
                <MovementRow
                  title={item.title}
                  detail={`${item.category}, ${item.account}`}
                  amount={item.amount}
                  icon={item.icon}
                  tone={item.tone}
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <p className="mt-5 text-xs text-slate">
          Demostración simplificada. En la app, la IA entiende frases mucho más libres.
        </p>
      </div>
    </Section>
  )
}
