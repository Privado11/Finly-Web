import { useMemo, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Sparkles } from 'lucide-react'

import { LedgerRow, Section, SectionHeading } from '@/components/finly-ui'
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
    <Section id="escribe" aria-labelledby="escribe-titulo">
      <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
        <SectionHeading id="escribe-titulo" title="Lo que no avisa ningún banco, lo escribes como hablas" />
        <p className="max-w-[46ch] text-lg leading-relaxed text-mist">
          El efectivo, el fiado, el bus. Escribe una frase y Finly separa cada movimiento, entiende «25 mil» y usa la
          cuenta que mencionas. Para un comprobante, compártelo con Finly: el texto se lee en tu teléfono y la imagen
          nunca sale de él.
        </p>
      </div>

      <form onSubmit={onSubmit} className="mt-14 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="quick" className="sr-only">
          Escribe tus movimientos
        </label>
        <div className="relative flex-1">
          <Sparkles className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-brass" aria-hidden="true" />
          <Input
            id="quick"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ej. almuerzo 25 mil, taxi 12 mil"
            className="h-16 pl-14 text-lg md:text-xl"
            autoComplete="off"
          />
        </div>
        <Button type="submit" size="lg" className="h-16 px-9 text-base">
          Anotar
        </Button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm text-slate">Prueba con</span>
        {examples.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => pickExample(example)}
            aria-pressed={submitted === example}
            className="min-h-10 rounded-full border border-hair px-4 py-1.5 text-left text-sm text-mist transition-colors hover:border-slate hover:text-foreground aria-pressed:border-brass/70 aria-pressed:text-foreground"
          >
            {example}
          </button>
        ))}
      </div>

      <div className="mt-10">
        <p className="text-sm text-slate" aria-live="polite">
          {items.length === 0
            ? 'No encontré un monto. Prueba con algo como «taxi 12 mil».'
            : items.length === 1
              ? 'Se anotaría así:'
              : `Se anotarían ${items.length} movimientos:`}
        </p>
        <div className="mt-2 border-t border-hair">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((item) => (
              <motion.div
                key={`${submitted}-${item.id}`}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <LedgerRow time="Ahora" title={item.title} detail={`${item.category}, ${item.account}`} amount={item.amount} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <p className="mt-4 text-[13px] text-slate">Versión simplificada para esta página. En la app, la IA entiende frases mucho más libres.</p>
      </div>
    </Section>
  )
}
