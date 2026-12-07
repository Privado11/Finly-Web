import type { IconName, Tone } from '@/lib/icons'

/**
 * Versión de juguete de la entrada rápida, solo para la demostración del sitio.
 * En la app, este texto lo interpreta la IA del servidor (Edge Function parse-entry),
 * que entiende mucho más que estas reglas.
 */
export type ParsedItem = {
  id: string
  title: string
  category: string
  account: string
  amount: number
  icon: IconName
  tone: Tone
}

const ACCOUNTS: [RegExp, string][] = [
  [/\bnequi\b/, 'Nequi'],
  [/\bdaviplata\b/, 'DaviPlata'],
  [/\bbancolombia\b/, 'Bancolombia'],
  [/\bdavivienda\b/, 'Davivienda'],
  [/\bnu\b/, 'Nu'],
  [/\b(tarjeta|credito)\b/, 'Tarjeta de crédito'],
  [/\b(efectivo|cash)\b/, 'Efectivo'],
]

type Rule = { words: RegExp; category: string; icon: IconName; tone: Tone; income?: boolean }

const RULES: Rule[] = [
  { words: /\b(salario|sueldo|nomina|me pagaron|pago de|quincena|venta|vendi|recibi)\b/, category: 'Ingresos', icon: 'up', tone: 'moss', income: true },
  { words: /\b(almuerzo|desayuno|cena|comida|restaurante|corrientazo|hamburguesa|pizza|cafe|tinto|empanada)/, category: 'Restaurantes', icon: 'food', tone: 'brass' },
  { words: /\b(mercado|d1|ara|exito|olimpica|carulla|tienda|super)/, category: 'Mercado', icon: 'cart', tone: 'brass' },
  { words: /\b(taxi|uber|didi|indrive|bus|buseta|transmilenio|mototaxi|gasolina|peaje|parqueadero)/, category: 'Transporte', icon: 'car', tone: 'sky' },
  { words: /\b(netflix|spotify|disney|youtube|prime|hbo|max)\b/, category: 'Suscripciones', icon: 'film', tone: 'rose' },
  { words: /\b(arriendo|luz|agua|gas|internet|celular|plan|administracion)\b/, category: 'Hogar', icon: 'bank', tone: 'slate' },
]

const AMOUNT = /(\d+(?:[.,]\d+)*)\s*(mil|k|lucas?|barras?|millones|millon|mill[oó]n|palos?)?\b/

const strip = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

function toAmount(raw: string, unit: string | undefined): number | null {
  const digits = raw.replace(/[.,](?=\d{3}\b)/g, '').replace(',', '.')
  let value = Number(digits)
  if (!Number.isFinite(value) || value <= 0) return null
  const u = unit ? strip(unit) : ''
  if (/^(mil|k|luca|lucas|barra|barras)$/.test(u)) value *= 1_000
  else if (/^(millon|millones|palo|palos)$/.test(u)) value *= 1_000_000
  else if (value < 1_000) value *= 1_000 // "taxi 12" en Colombia casi siempre es 12 mil
  return Math.round(value)
}

export function quickParse(text: string): ParsedItem[] {
  return text
    .split(/,|;|\n|\s+y\s+/i)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .flatMap((chunk, index) => {
      const plain = strip(chunk)
      const match = plain.match(AMOUNT)
      if (!match) return []
      const amount = toAmount(match[1], match[2])
      if (!amount) return []

      const account = ACCOUNTS.find(([re]) => re.test(plain))
      const rule = RULES.find((r) => r.words.test(plain))
      const titleWords = chunk
        .replace(new RegExp(AMOUNT.source, 'i'), ' ')
        .split(/\s+/)
        .filter((w) => w && !(account && account[0].test(strip(w))) && !/^(en|con|de|por|el|la|los|las|un|una|pague|pagué|gaste|gasté)$/i.test(w))
      const title = titleWords.join(' ').trim() || rule?.category || 'Movimiento'

      return [
        {
          id: `${index}-${title}-${amount}`,
          title: title.charAt(0).toUpperCase() + title.slice(1),
          category: rule?.category ?? 'Varios',
          account: account?.[1] ?? 'Efectivo',
          amount: rule?.income ? amount : -amount,
          icon: rule?.icon ?? 'cart',
          tone: rule?.tone ?? 'slate',
        },
      ]
    })
}
