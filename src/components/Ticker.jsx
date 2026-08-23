import { dishes } from '../data/dishes'
import './Ticker.css'

// Signature element: a chalkboard-style ticker naming tonight's dishes,
// standing in for the menu board you'd see at the restaurant entrance.
export default function Ticker() {
  const names = dishes.map((d) => d.name)
  const loop = [...names, ...names]

  return (
    <div className="ticker" role="marquee" aria-label="Featured dishes tonight">
      <div className="ticker__track">
        {loop.map((name, idx) => (
          <span className="ticker__item" key={`${name}-${idx}`}>
            {name}
            <span className="ticker__dot">&#10022;</span>
          </span>
        ))}
      </div>
    </div>
  )
}
