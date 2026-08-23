import { useReveal } from '../hooks/useReveal'
import { handleImageError } from '../utils/imageFallback'
import './AboutUs.css'

const STATS = [
  { value: '12+', label: 'Years serving Puzhuthivakkam' },
  { value: '3', label: 'Kitchens under one roof' },
  { value: '40+', label: 'Dishes on rotation' },
]

export default function AboutUs() {
  const [ref, isVisible] = useReveal()

  return (
    <section id="about" className="about">
      <div className="container about__inner">
        <div ref={ref} className={`about__text reveal ${isVisible ? 'is-visible' : ''}`}>
          <p className="eyebrow">About Us</p>
          <h2 className="section-heading">
            Three kitchens, one long table.
          </h2>
          <p className="section-sub about__body">
            SURYA Multicuisine Restaurant started as a single tandoor stall and grew into a
            kitchen that speaks three culinary languages fluently — North Indian, Indo-Chinese,
            and wood-fired Italian. We cook to order, source produce daily, and keep the menu
            small enough that every dish gets attention. No shortcuts, no reheated gravies.
          </p>

          <div className="about__stats">
            {STATS.map((stat) => (
              <div className="about__stat" key={stat.label}>
                <span className="about__stat-value">{stat.value}</span>
                <span className="about__stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about__media">
          <img
            src="https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=700&auto=format&fit=crop"
            alt="Chef plating a dish in the SURYA kitchen"
            onError={handleImageError}
          />
          <div className="about__media-badge">
            <span>Fresh, daily</span>
          </div>
        </div>
      </div>
    </section>
  )
}
