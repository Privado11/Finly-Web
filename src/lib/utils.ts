import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Pesos colombianos sin decimales: 186450 → "$ 186.450". */
export function cop(value: number, { sign = false }: { sign?: boolean } = {}) {
  const abs = Math.abs(Math.round(value)).toLocaleString('es-CO')
  const prefix = sign ? (value < 0 ? '−' : '+') : value < 0 ? '−' : ''
  return `${prefix}$ ${abs}`
}
