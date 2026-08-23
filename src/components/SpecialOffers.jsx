import { offers as fallbackOffers } from '../data/offers'
import { useReveal } from '../hooks/useReveal'
import { useApiData } from '../hooks/useApiData'
import { getOffers } from '../api/client'
import './SpecialOffers.css'

export default function SpecialOffers() {
  const [ref, isVisible] = useReveal()
  const { data: offers } = useApiData(getOffers, fallbackOffers)

  return (
    <section id="offers" className="offers">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <p className="eyebrow offers__eyebrow">Special Offers</p>
          <h2 className="section-heading offers__heading">Combos worth planning dinner around.</h2>
        </div>

        <div className="offers__grid">
          {offers.map((offer, idx) => (
            <div className="offer-card" key={offer.id}>
              <span className="offer-card__stamp">{offer.discount}</span>
              <h3>{offer.title}</h3>
              <p className="offer-card__detail">{offer.detail}</p>
              <span className="offer-card__validity">{offer.validity}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
