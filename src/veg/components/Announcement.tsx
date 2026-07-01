import { Sun, Truck, Sprout } from 'lucide-react'

const items = [
  { icon: Sun, text: 'Cosechado al amanecer en el Valle Sagrado' },
  { icon: Truck, text: 'Entrega el mismo día en Cusco y Urubamba' },
  { icon: Sprout, text: 'Cultivo 100% orgánico, sin agroquímicos' },
]

export function Announcement() {
  return (
    <div className="bg-vv-forest-deep text-vv-cream">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-8 overflow-hidden px-6 py-2.5">
        {items.map(({ icon: Icon, text }) => (
          <span
            key={text}
            className="vv-label flex items-center gap-2 whitespace-nowrap text-[0.62rem] text-vv-cream/85 sm:text-[0.66rem]"
          >
            <Icon size={13} strokeWidth={2} className="text-vv-maize" />
            <span className={items[0].text === text ? '' : 'hidden md:inline'}>{text}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
