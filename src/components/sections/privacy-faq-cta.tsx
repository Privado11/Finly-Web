import { ArrowDownToLine } from 'lucide-react'

import { Logo, Section, SectionHeading } from '@/components/finly-ui'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { DOWNLOAD_URL, faqs } from '@/lib/content'

const YEAR = new Date().getFullYear()

const promises: { title: string; body: string }[] = [
  { title: 'Solo las apps que eliges', body: 'Activas y quitas bancos cuando quieras, desde la misma app.' },
  { title: 'Filtro antes de enviar', body: 'Códigos, claves temporales y publicidad nunca salen de tu teléfono.' },
  { title: 'Se abre con tu huella', body: 'Y ocultas los saldos con un toque si alguien mira tu pantalla.' },
  { title: 'Funciona sin señal', body: 'Lo que registras se guarda en el teléfono y sube cuando hay conexión.' },
]

export function Privacy() {
  return (
    <Section id="privacidad" aria-labelledby="privacidad-titulo" ruled>
      <SectionHeading
        id="privacidad-titulo"
        title="Tu plata, tus reglas"
        lead="Finly lee lo mínimo para hacer su trabajo y te deja ver y decidir qué pasa con cada aviso."
      />
      <ul className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {promises.map(({ title, body }) => (
          <li key={title} className="border-t-2 border-brass pt-6">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 leading-relaxed text-mist">{body}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Faq() {
  return (
    <Section
      id="preguntas"
      aria-labelledby="preguntas-titulo"
      ruled
      className="grid gap-x-20 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]"
    >
      <div>
        <SectionHeading id="preguntas-titulo" title="Lo que suelen preguntar" className="lg:sticky lg:top-28" />
      </div>
      <Accordion type="single" collapsible className="border-t border-hair">
        {faqs.map((faq) => (
          <AccordionItem key={faq.q} value={faq.q}>
            <AccordionTrigger>{faq.q}</AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed">{faq.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  )
}

/** La única banda de color pleno: el latón de la marca, con texto tinta. */
export function FinalCta() {
  return (
    <section id="descargar" aria-labelledby="descargar-titulo" className="bg-brass text-on-brass">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:px-8 md:py-32 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:items-end">
        <h2 id="descargar-titulo" className="display text-[clamp(2.75rem,5.6vw,4.75rem)] leading-[0.98] tracking-[-0.03em]">
          Deja de anotar.
          <br />
          Empieza a entender.
        </h2>
        <div>
          <p className="max-w-[36ch] text-lg leading-relaxed text-on-brass/80">
            Instala Finly, activa tus bancos y deja que el próximo aviso se anote solo.
          </p>
          <a
            href={DOWNLOAD_URL}
            className="mt-8 inline-flex h-14 items-center gap-2.5 rounded-full bg-ink px-8 text-base font-semibold text-bone transition-colors hover:bg-ink-deep focus-visible:outline-ink"
          >
            <ArrowDownToLine className="size-5" aria-hidden="true" />
            Descargar para Android
          </a>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-slate md:px-8">
        <span className="flex items-center gap-4">
          <Logo className="text-bone" />
          Hecho en Colombia
        </span>
        <span>© {YEAR} Finly</span>
      </div>
    </footer>
  )
}
