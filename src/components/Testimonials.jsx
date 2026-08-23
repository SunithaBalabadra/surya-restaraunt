import { testimonials as fallbackTestimonials } from '../data/testimonials'
import { useReveal } from '../hooks/useReveal'
import { useApiData } from '../hooks/useApiData'
import { getTestimonials } from '../api/client'
import './Testimonials.css'

function Stars({ rating }) {
  return (
    <div className="testimonial-card__stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden="true">{i < rating ? '★' : '☆'}</span>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [ref, isVisible] = useReveal()
  const { data: testimonials } = useApiData(getTestimonials, fallbackTestimonials)

  return (
    <section className="testimonials">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <p className="eyebrow">Customer Reviews</p>
          <h2 className="section-heading">What the neighborhood is saying.</h2>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((t) => (
            <blockquote className="testimonial-card" key={t.id}>
              <Stars rating={t.rating} />
              <p className="testimonial-card__quote">&ldquo;{t.quote}&rdquo;</p>
              <footer>
                <span className="testimonial-card__name">{t.name}</span>
                <span className="testimonial-card__role">{t.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
