import { Quote } from 'lucide-react'
import { testimonials } from '../data'

export function Testimonials() {
  const track = [...testimonials, ...testimonials]

  return (
    <section className="vv-section vv-grain overflow-hidden bg-vv-purple text-vv-cream">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="max-w-xl">
          <span className="vv-label text-vv-maize">Voces del valle</span>
          <h2 className="vv-h2 mt-3 text-vv-cream">Quienes ya comen del andén</h2>
        </div>
      </div>

      <div className="vv-marquee-view relative z-10 mt-12 overflow-hidden">
        <div className="vv-marquee flex gap-6">
          {track.map((testimonial, index) => (
            <figure
              key={`${testimonial.name}-${index}`}
              className="w-[300px] shrink-0 rounded-3xl border border-vv-cream/15 bg-white/8 p-7 backdrop-blur sm:w-[360px]"
            >
              <Quote size={26} className="text-vv-maize" />
              <blockquote className="vv-display mt-4 text-lg leading-snug text-vv-cream">
                “{testimonial.text}”
              </blockquote>
              <figcaption className="mt-5">
                <p className="font-semibold text-vv-cream">{testimonial.name}</p>
                <p className="vv-label mt-0.5 text-[0.58rem] text-vv-cream/65">
                  {testimonial.place}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
