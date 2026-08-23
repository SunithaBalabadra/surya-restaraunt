import Ticker from './Ticker'
import './Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__media" aria-hidden="true" />
      <div className="hero__scrim" aria-hidden="true" />

      <div className="container hero__content">
        <p className="eyebrow hero__eyebrow">Est. Puzhuthivakkam &middot; Multicuisine kitchen</p>
        <h1 className="hero__title">
          Flavour without
          <br />
          <span className="hero__title-accent">borders.</span>
        </h1>
        <p className="hero__tagline">
          North Indian tandoor, Indo-Chinese wok, and wood-fired Italian — one table,
          three kitchens, zero compromise.
        </p>
        <div className="hero__actions">
          <a href="#menu" className="btn btn-primary">View Menu</a>
          <a href="#menu" className="btn btn-ghost hero__ghost">Order Now</a>
        </div>
      </div>

      <Ticker />
    </section>
  )
}
