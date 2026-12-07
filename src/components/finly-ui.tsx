import type { ComponentProps, ReactNode } from 'react'
import { ArrowDownToLine } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { DOWNLOAD_URL } from '@/lib/content'
import { icons, type IconName, type Tone } from '@/lib/icons'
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

export function Section({ className, children, ...props }: ComponentProps<'section'>) {
  return (
    <section className={cn('mx-auto w-full max-w-6xl px-6 py-24 md:px-8 md:py-32', className)} {...props}>
      {children}
    </section>
  )
}


const TONES: Record<Tone, { bg: string; fg: string }> = {
  brass: { bg: 'bg-[#2b2a22]', fg: 'text-brass' },
  sky: { bg: 'bg-[#1f2a33]', fg: 'text-sky' },
  moss: { bg: 'bg-[#23302a]', fg: 'text-moss' },
  rose: { bg: 'bg-[#2a2530]', fg: 'text-rose' },
  slate: { bg: 'bg-surface-hi', fg: 'text-mist' },
}

export function CategoryIcon({ icon, tone, size = 'md' }: { icon: IconName; tone: Tone; size?: 'md' | 'lg' }) {
  const Icon = icons[icon]
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full',
        TONES[tone].bg,
        size === 'lg' ? 'size-11' : 'size-10',
      )}
    >
      <Icon className={cn('size-[18px]', TONES[tone].fg)} strokeWidth={2} aria-hidden="true" />
    </span>
  )
}

export function MovementRow({
  title,
  detail,
  amount,
  icon,
  tone,
  className,
}: {
  title: string
  detail: string
  amount: number
  icon: IconName
  tone: Tone
  className?: string
}) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <CategoryIcon icon={icon} tone={tone} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[15px] font-semibold">{title}</div>
        <div className="truncate text-xs text-slate">{detail}</div>
      </div>
      <div className={cn('tabular text-[15px] font-semibold', amount > 0 && 'text-moss')}>
        {cop(amount, { sign: true })}
      </div>
    </div>
  )
}
