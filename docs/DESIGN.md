# Finly web — plan de diseño

Hecho siguiendo el skill `frontend-design`: primero el plan, luego la revisión contra lo genérico, después el código.

## Brief

- **Qué es:** la página de presentación de Finly, una app Android que convierte las notificaciones de los bancos en movimientos registrados.
- **Para quién:** personas en Colombia que usan varias cuentas y billeteras (banco, Nequi, DaviPlata, tarjeta) y nunca logran llevar las cuentas a mano.
- **Su trabajo principal:** que en el primer vistazo se entienda el mecanismo (*el aviso del banco se vuelve un registro solo*) y que la persona descargue el APK.
- **Vernáculo del tema:** la libreta de cuentas donde se anota a mano (fecha, concepto, valor, saldo), el extracto bancario y la cortina de notificaciones del celular. Pesos colombianos con punto de miles, «25 mil», «2 palos».

## Plan v1 (primer borrador)

- **Color:** Tinta `#12161B` · Superficie `#1A2028` · Hueso `#EEEAE1` · Latón `#C9A667` · Musgo `#7FA07A` · Arcilla `#BE7B62`
- **Tipo:** Fraunces para titulares y cifras; Inter para texto e interfaz.
- **Layout:** titular a la izquierda y un teléfono con la demo a la derecha. Debajo, secciones en tarjetas redondeadas: pasos, entrada rápida, gráficos, transferencias, privacidad, preguntas y descarga.

```
┌──────────────────────────────┬───────────────┐
│ Tu banco te avisa.           │  ┌─────────┐  │
│ Finly lo anota.              │  │ teléfono│  │
│ texto · [Descargar] [Ver]    │  │  demo   │  │
│                              │  └─────────┘  │
└──────────────────────────────┴───────────────┘
[tarjeta] [tarjeta] [tarjeta]
```

## Revisión contra lo genérico

Cómo saldría una landing para cualquier app de finanzas: titular a la izquierda y un teléfono a la derecha con un resplandor detrás, seguido de tarjetas redondeadas idénticas con la misma sombra. El plan v1 era casi eso. Cambios:

| Parte del plan v1 | Problema | Cambio |
|---|---|---|
| Teléfono con resplandor en el hero | Es el hero por defecto de cualquier app; además encierra lo interesante en un marco pequeño | El mecanismo pasa a ocupar todo el ancho: **avisos que llegan → Finly decide → tu libreta**. Se ve el filtro descartar un código de verificación, algo que solo Finly hace |
| Titular a la izquierda, imagen a la derecha | Composición gastada | El titular y el texto comparten una fila; el escenario de captura va debajo, a todo el ancho |
| Tarjetas redondeadas idénticas en todas las secciones | Rasgo 4 del skill (kit de tarjetas SaaS) | Las tarjetas se reservan para lo que de verdad es interfaz: notificaciones, campos y la fila por revisar. El resto son bandas con reglas finas, como una libreta |
| Movimientos como lista de app | Correcto, pero sin carácter | Las filas imitan la libreta: hora, concepto, valor **y saldo corrido** en Fraunces con cifras tabulares |
| Fondo casi negro con un solo acento (rasgo 2) | Viene de la marca de la app, así que se queda | El latón no se usa como chispa suelta: llena **toda la banda final** (fondo latón y texto tinta). Musgo y arcilla solo significan ingreso y gasto |
| Pasos 1-2-3 en columnas | Solo vale si es una secuencia | Lo es, y ahora cada número es el encabezado de un carril del escenario |
| Gráfico de categorías en tarjeta | Kit de tarjetas | Barras horizontales en HTML, a todo el ancho, con la cifra total grande al lado |

## Plan v2 (el que se construye)

### Color (6 tokens)

| Nombre | Hex | Uso |
|---|---|---|
| Tinta | `#12161B` | Fondo de toda la página |
| Tinta alta | `#1A2028` | Solo piezas de interfaz (notificaciones, campos) |
| Hueso | `#EEEAE1` | Texto |
| Latón | `#C9A667` | Acciones y la banda final completa |
| Musgo | `#7FA07A` | Ingresos (siempre con signo +) |
| Arcilla | `#BE7B62` | Gastos y lo descartado (siempre con signo −) |

Apoyos: pizarra `#8B93A0` para texto secundario y línea `#2A323C` para reglas.

### Tipo

- **Fraunces** para titulares y **todas las cifras de dinero** (cifras tabulares), porque en una libreta el número es el protagonista.
- **Inter** para el texto y la interfaz.
- Escala: 13 / 15 / 17 (cuerpo) / 21 / 28 / 44 / 84 px. Interlineado 1,6 en el cuerpo y 1,0 a 1,05 en titulares. Líneas de menos de 70 caracteres.
- Sin mayúsculas sostenidas, sin etiquetas sobre los títulos y sin una palabra resaltada en el titular.

### Layout

```
[F Finly]            Cómo funciona  Entrada rápida  …        [Descargar]

Tu banco te avisa.                         Texto de entrada (≤ 38 car./línea)
Finly lo anota.                            [Descargar para Android] [Ver…]

─────────────────────────────────────────────────────────────────────────
1 Llega a tu teléfono  │ 2 Finly decide          │ 3 Queda en tu libreta
┌──────────────────┐   │                         │ 10:42  Éxito   −186.450  12.263.850
│ Compra $186.450… │ ──┼─▶ Es una compra ✓ ──────┼▶ 08:15  Taxi     −12.000  12.450.300
└──────────────────┘   │   Un código: se queda ✕ │ …
─────────────────────────────────────────────────────────────────────────

Escribe como hablas                         (texto)
[ almuerzo 25 mil nequi, taxi 12 mil                          ] [Anotar]
  filas en formato libreta

Diciembre: $ 2.130.400                      Mes a mes [Ingresos y gastos | Lo que te quedó]
Comida      ████████████████  820.000       ▇ ▆ ▇ ▆ ▇ ▃
Hogar       ███████████       560.000
…

Transferencias (demo)            │  Por revisar (demo)

Tu plata, tus reglas: 4 compromisos en fila

Preguntas    │  acordeón

███████████████ banda latón: «Deja de anotar. Empieza a entender.» [Descargar] ███████████████
```

- Todo alineado a la izquierda, contenido hasta 1200 px, bandas a todo el ancho.
- En el celular, el escenario se apila: aviso → decisión → libreta.

### Principios

1. **Lo memorable es una sola cosa:** el escenario de captura en movimiento. Todo lo demás es sobrio y quieto.
2. **El dinero se lee como en una libreta:** hora, concepto, valor y saldo, en cifras tabulares.
3. **Una sola animación automática** (el escenario), que se pausa fuera de pantalla y respeta «reducir movimiento». El resto solo se mueve cuando la persona actúa.
4. **Nada inventado:** las cifras están marcadas como de ejemplo; no hay testimonios, precios ni conteo de usuarios.
5. **El color tiene significado:** latón para actuar, musgo para lo que entra y arcilla para lo que sale.

## Notas para próximas iteraciones

- Ya probado: el teléfono como hero (descartado por genérico).
- Pendiente: una imagen `og:image` con el escenario y un video real de la app si llega a existir.
