import { useEffect, useState, type MouseEvent } from 'react'
import { Menu } from 'lucide-react'

import { DownloadButton, Logo } from '@/components/finly-ui'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

const links = [
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#escribe', label: 'Entrada rápida' },
  { href: '#graficos', label: 'Gráficos' },
  { href: '#privacidad', label: 'Privacidad' },
  { href: '#preguntas', label: 'Preguntas' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Con el menú abierto la página está bloqueada: se cierra primero y luego se navega.
  const goTo = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault()
    setMenuOpen(false)
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
      history.replaceState(null, '', href)
    }, 320)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-colors duration-300',
        scrolled ? 'border-hair bg-ink/85 backdrop-blur-xl' : 'border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-6 px-6 md:px-8">
        <a href="#inicio" aria-label="Finly, ir al inicio" className="text-foreground">
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-[15px] text-mist transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <DownloadButton />
        </div>

        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menú">
              <Menu className="size-6" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetTitle className="pt-2">
              <Logo />
            </SheetTitle>
            <SheetDescription className="sr-only">Secciones del sitio</SheetDescription>
            <nav aria-label="Móvil" className="flex flex-col">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => goTo(e, link.href)}
                  className="border-b border-hair py-4 text-lg text-bone"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-auto" onClick={() => setMenuOpen(false)}>
              <DownloadButton size="lg" className="w-full" />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
