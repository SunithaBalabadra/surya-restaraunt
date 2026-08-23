import { useReveal } from '../hooks/useReveal'
import './WhyChooseUs.css'

const FEATURES = [
  {
    icon: '🍛',
    title: 'Multi-Cuisine Food',
    desc: 'North Indian, Indo-Chinese, and Italian — cooked in three dedicated kitchens.',
  },
  {
    icon: '🌿',
    title: 'Quality Ingredients',
    desc: 'Produce sourced daily; no frozen shortcuts on anything that matters.',
  },
  {
    icon: '⚡',
    title: 'Fast Service',
    desc: 'Kitchen-to-table in under 20 minutes for most mains, even on busy nights.',
  },
  {
    icon: '🕯️',
    title: 'Great Ambience',
    desc: 'Warm lighting, low noise, and seating that works for dates and families alike.',
  },
  {
    icon: '💰',
    title: 'Affordable Pricing',
    desc: 'Restaurant-quality plating at prices built for regular weeknight visits.',
  },
]

export default function WhyChooseUs() {
  const [ref, isVisible] = useReveal()

  return (
    <section className="why-us">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <p className="eyebrow">Why Choose Us</p>
          <h2 className="section-heading">Five reasons regulars keep coming back.</h2>
        </div>

        <div className="why-us__grid">
          {FEATURES.map((feature) => (
            <div className="why-us__card" key={feature.title}>
              <span className="why-us__icon" aria-hidden="true">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
