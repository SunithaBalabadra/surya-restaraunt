import { useReveal } from '../hooks/useReveal'
import './ContactLocation.css'

const DETAILS = [
  { icon: '📍', label: 'Location', value: 'Puzhuthivakkam, Chennai, Tamil Nadu 600091' },
  { icon: '📞', label: 'Phone', value: '+91 98765 43210' },
  { icon: '🕐', label: 'Opening Hours', value: 'Every day, 11:00 AM – 11:00 PM' },
]

export default function ContactLocation() {
  const [ref, isVisible] = useReveal()

  return (
    <section id="contact" className="contact">
      <div className="container contact__inner">
        <div ref={ref} className={`contact__info reveal ${isVisible ? 'is-visible' : ''}`}>
          <p className="eyebrow">Contact &amp; Location</p>
          <h2 className="section-heading">Find us, call us, come hungry.</h2>

          <ul className="contact__list">
            {DETAILS.map((item) => (
              <li key={item.label}>
                <span className="contact__icon" aria-hidden="true">{item.icon}</span>
                <div>
                  <span className="contact__label">{item.label}</span>
                  <span className="contact__value">{item.value}</span>
                </div>
              </li>
            ))}
          </ul>

          <a
            className="btn btn-primary contact__map-cta"
            href="https://maps.google.com/?q=Puzhuthivakkam+Chennai"
            target="_blank"
            rel="noreferrer"
          >
            Get Directions
          </a>
        </div>

        <div className="contact__map" role="img" aria-label="Map placeholder showing restaurant location">
          <iframe
            title="SURYA Multicuisine Restaurant location"
            src="https://maps.google.com/maps?q=Puzhuthivakkam%2C%20Chennai&t=&z=13&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
