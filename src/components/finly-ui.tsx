import type { ComponentProps, ReactNode } from 'react'
import { ArrowDownToLine } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { DOWNLOAD_URL } from '@/lib/content'
import { cn, cop } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="var(--brass)" />
        <path d="M11 23V9h11M11 16h8" stroke="var(--on-brass)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="display text-[26px] font-semibold tracking-[-0.01em]">Finly</span>
    </span>
  )
}

export function DownloadButton({ size = 'default', className }: { size?: 'default' | 'lg'; className?: string }) {
  return (
    <Button asChild size={size} className={className}>
      <a href={DOWNLOAD_URL}>
        <ArrowDownToLine aria-hidden="true" />
        Descargar para Android
      </a>
    </Button>
  )
}

export function SectionHeading({
  title,
  lead,
  className,
  id,
}: {
  title: ReactNode
  lead?: ReactNode
  className?: string
  id?: string
}) {
  return (
    <div className={cn('max-w-2xl', className)}>
      <h2 id={id} className="display text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.04]">
        {title}
      </h2>
      {lead && <p className="mt-5 text-lg leading-relaxed text-mist md:text-xl">{lead}</p>}
    </div>
  )
}

/** Sección de contenido. Con `ruled`, una regla fina a todo el ancho la separa de la anterior. */
export function Section({ className, children, ruled, ...props }: ComponentProps<'section'> & { ruled?: boolean }) {
  return (
    <div className={cn(ruled && 'border-t border-hair')}>
      <section className={cn('mx-auto w-full max-w-6xl px-6 py-24 md:px-8 md:py-28', className)} {...props}>
        {children}
      </section>
    </div>
  )
}


/**
 * Una línea de la libreta: hora, concepto, valor y saldo corrido.
 * Es el formato que se repite en toda la página (escenario, entrada rápida).
 */
export function LedgerRow({
  time,
  title,
  detail,
  amount,
  moved,
  balance,
  className,
}: {
  time?: string
  title: string
  detail: string
  amount: number
  /** Transferencia entre cuentas propias: se muestra sin signo y no cambia el saldo total. */
  moved?: number
  balance?: number
  className?: string
}) {
  return (
    <div
      className={cn(
        'grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-x-4 border-b border-hair py-3.5 last:border-b-0',
        className,
      )}
    >
      <span className="tabular w-11 text-[13px] text-slate">{time ?? ''}</span>
      <span className="min-w-0">
        <span className="block truncate font-medium">{title}</span>
        <span className="block truncate text-[13px] text-slate">{detail}</span>
      </span>
      <span className="text-right">
        <span
          className={cn(
            'display tabular block text-[19px] leading-tight',
            moved !== undefined ? 'text-mist' : amount > 0 ? 'text-moss' : 'text-bone',
          )}
        >
          {moved !== undefined ? cop(moved) : cop(amount, { sign: true })}
        </span>
        {balance !== undefined && <span className="tabular block text-[12px] text-slate">saldo {cop(balance)}</span>}
      </span>
    </div>
  )
}
