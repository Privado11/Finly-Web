import { lazy, Suspense } from 'react'

import { Hero } from '@/components/sections/hero'
import { HowItWorks } from '@/components/sections/how-it-works'
import { Faq, FinalCta, Privacy, SiteFooter } from '@/components/sections/privacy-faq-cta'
import { QuickEntry } from '@/components/sections/quick-entry'
import { SiteHeader } from '@/components/sections/site-header'
import { TransfersAndReview } from '@/components/sections/transfers-review'

// Los gráficos (recharts) son lo más pesado: se cargan aparte para que la portada aparezca rápido.
const Charts = lazy(() => import('@/components/sections/charts').then((m) => ({ default: m.Charts })))

export default function App() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only z-50 rounded-full bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Saltar al contenido
      </a>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <HowItWorks />
        <QuickEntry />
        <Suspense fallback={<div id="graficos" className="min-h-[900px] border-y border-hair bg-ink-raised" />}>
          <Charts />
        </Suspense>
        <TransfersAndReview />
        <Privacy />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}
