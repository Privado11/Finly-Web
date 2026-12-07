import { ArrowUp, Car, Clapperboard, Landmark, ShoppingCart, UtensilsCrossed, type LucideIcon } from 'lucide-react'

/** Íconos de categoría usados en las filas de movimientos (los mismos conceptos de la app). */
export const icons = {
  cart: ShoppingCart,
  car: Car,
  up: ArrowUp,
  film: Clapperboard,
  food: UtensilsCrossed,
  bank: Landmark,
} satisfies Record<string, LucideIcon>

export type IconName = keyof typeof icons

/** Tono de color de cada categoría (fondo oscuro + trazo de color). */
export type Tone = 'brass' | 'sky' | 'moss' | 'rose' | 'slate'
