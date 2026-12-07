import { Filter, Fingerprint, Smartphone, WifiOff, type LucideIcon } from 'lucide-react'

import { DownloadButton, Logo, Section, SectionHeading } from '@/components/finly-ui'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { faqs } from '@/lib/content'

const YEAR = new Date().getFullYear()

const promises: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Smartphone, title: 'Solo las apps que eliges', body: 'Activas y quitas bancos cuando quieras, desde la misma app.' },
  { icon: Filter, title: 'Filtro antes de enviar', body: 'Códigos, claves temporales y publicidad nunca salen de tu teléfono.' },
  { icon: Fingerprint, title: 'Se abre con tu huella', body: 'Y ocultas los saldos con un toque si alguien mira tu pantalla.' },
  { icon: WifiOff, title: 'Funciona sin señal', body: 'Lo que registras se guarda en el teléfono y sube solo cuando hay conexión.' },
]

export function Privacy() {
  return (
    <div className="border-t border-hair">
      <Section id="privacidad" aria-labelledby="privacidad-titulo" className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          id="privacidad-titulo"
          title="Tu plata, tus reglas"
          lead="Finly lee lo mínimo para hacer su trabajo y te deja ver y decidir qué pasa con cada aviso."
        />
        <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {promises.map(({ icon: Icon, title, body }) => (
            <li key={title}>
              <Icon className="size-6 text-brass" strokeWidth={1.8} aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-mist">{body}</p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}

export function Faq() {
  return (
    <div className="border-t border-hair bg-ink-raised">
      <Section id="preguntas" aria-labelledby="preguntas-titulo" className="max-w-3xl">
        <SectionHeading id="preguntas-titulo" title="Preguntas frecuentes" />
        <Accordion type="single" collapsible className="mt-10">
          {faqs.map((faq) => (
            <AccordionItem key={faq.q} value={faq.q}>
              <AccordionTrigger>{faq.q}</AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>
    </div>
  )
}

export function FinalCta() {
  return (
    <Section id="descargar" aria-labelledby="descargar-titulo" className="text-center md:py-40">
      <h2 id="descargar-titulo" className="display mx-auto max-w-[14ch] text-[clamp(2.75rem,6vw,5.25rem)] leading-[1] tracking-[-0.028em]">
        Deja de anotar. Empieza a entender.
      </h2>
      <p className="mx-auto mt-6 max-w-[46ch] text-lg text-mist md:text-xl">
        Instala Finly, activa tus bancos y deja que el próximo aviso se registre solo.
      </p>
      <div className="mt-10 flex justify-center">
        <DownloadButton size="lg" />
      </div>
    </Section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-hair">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-slate md:px-8">
        <span className="flex items-center gap-4">
          <Logo className="scale-90 text-bone" />
          Hecho en Colombia
        </span>
        <span>© {YEAR} Finly</span>
      </div>
    </footer>
  )
}
