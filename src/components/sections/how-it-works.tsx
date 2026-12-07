import { Section, SectionHeading } from '@/components/finly-ui'

const steps = [
  {
    title: 'Llega el aviso',
    body: 'Finly escucha solo las apps que tú activaste. De las demás no guarda el texto: solo cuántas veces avisan, para sugerirte cuáles sumar.',
  },
  {
    title: 'Se filtra en tu teléfono',
    body: 'Códigos de verificación, alertas de acceso y publicidad se descartan ahí mismo, antes de salir del teléfono. También puedes crear tus propias reglas.',
  },
  {
    title: 'Se lee y se guarda',
    body: 'Una IA entiende el monto, el comercio, la cuenta y la categoría, y lo registra. Si duda, lo deja en Por revisar con los datos ya llenos.',
  },
]

export function HowItWorks() {
  return (
    <div id="como-funciona" className="border-y border-hair bg-ink-raised">
      <Section aria-labelledby="como-funciona-titulo">
        <SectionHeading
          id="como-funciona-titulo"
          title="De la notificación al movimiento, sin que escribas nada"
          lead="Activas las apps de tus bancos una vez. Desde ahí, cada aviso de dinero pasa por tres pasos."
        />
        <ol className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="relative border-t-2 border-brass pt-7">
              <span className="display block text-5xl leading-none text-brass" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-mist">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>
    </div>
  )
}
