/**
 * Contenido del sitio en un solo lugar.
 * Las cifras de gráficos y movimientos son DE EJEMPLO (las mismas de las capturas de la app);
 * el sitio lo dice junto a cada gráfico.
 */

/** Enlace del APK. Cámbialo por el real (p. ej. la página de releases de GitHub). */
export const DOWNLOAD_URL = '#descargar'

export type CategoryKey = 'comida' | 'hogar' | 'transporte' | 'suscripciones' | 'salud'

export const categories: { key: CategoryKey; name: string; amount: number; color: string }[] = [
  { key: 'comida', name: 'Comida', amount: 820_000, color: 'var(--brass)' },
  { key: 'hogar', name: 'Hogar', amount: 560_000, color: 'var(--iris)' },
  { key: 'transporte', name: 'Transporte', amount: 312_400, color: 'var(--sky)' },
  { key: 'suscripciones', name: 'Suscripciones', amount: 238_000, color: 'var(--rose)' },
  { key: 'salud', name: 'Salud', amount: 200_000, color: 'var(--clay)' },
]

export const months = [
  { month: 'Jul', ingresos: 5_200_000, gastos: 3_910_000 },
  { month: 'Ago', ingresos: 5_200_000, gastos: 4_380_000 },
  { month: 'Sep', ingresos: 5_400_000, gastos: 3_620_000 },
  { month: 'Oct', ingresos: 5_200_000, gastos: 4_090_000 },
  { month: 'Nov', ingresos: 5_600_000, gastos: 3_840_000 },
  { month: 'Dic', ingresos: 5_200_000, gastos: 2_130_400 },
]

export const faqs = [
  {
    q: '¿Con qué bancos funciona?',
    a: 'Con cualquier app que publique notificaciones de tus movimientos: bancos, billeteras digitales y tarjetas. Tú eliges cuáles escucha Finly, y la app te sugiere las que más avisan.',
  },
  {
    q: '¿Y si se equivoca?',
    a: 'Todo movimiento se puede editar o borrar. Cuando Finly no está seguro no lo guarda a ciegas: lo deja en Por revisar, con la razón y los datos ya llenos.',
  },
  {
    q: '¿Necesito internet?',
    a: 'No para registrar ni consultar. Los avisos que llegan sin conexión esperan en el teléfono y se procesan apenas vuelve la señal.',
  },
  {
    q: '¿Hay versión para iPhone?',
    a: 'No. iPhone no permite que una app lea las notificaciones de otras, así que Finly es solo para Android.',
  },
  {
    q: '¿Qué pasa con las transferencias entre mis cuentas?',
    a: 'Si llegan los dos avisos, el que sale y el que entra, Finly los une en una sola transferencia. Si solo llega uno, te pregunta a qué otra cuenta fue el dinero.',
  },
  {
    q: '¿Qué ve Finly de mis notificaciones?',
    a: 'Solo el texto de las apps que activaste. Los códigos de verificación, las alertas de acceso y la publicidad se descartan en el teléfono antes de enviar nada.',
  },
]
