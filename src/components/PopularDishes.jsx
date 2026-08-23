import { useMemo, useState } from 'react'
import { categories, dishes as fallbackDishes } from '../data/dishes'
import DishCard from './DishCard'
import { useReveal } from '../hooks/useReveal'
import { useApiData } from '../hooks/useApiData'
import { getDishes } from '../api/client'
import './PopularDishes.css'

export default function PopularDishes() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [ref, isVisible] = useReveal()
  const { data: dishes, source } = useApiData(getDishes, fallbackDishes)

  const filteredDishes = useMemo(() => {
    if (activeCategory === 'All') return dishes
    return dishes.filter((dish) => dish.category === activeCategory)
  }, [activeCategory, dishes])

  return (
    <section id="menu" className="popular-dishes">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <p className="eyebrow">Popular Dishes</p>
          <h2 className="section-heading">What everyone orders twice.</h2>
          <p className="section-sub">
            A tight menu of crowd favorites, pulled from three different kitchens.
          </p>
          <p className="data-source-note">
            {source === 'api' ? '● Live from API' : '○ Offline demo data (API not running)'}
          </p>
        </div>

        <div className="popular-dishes__filters" role="tablist" aria-label="Filter dishes by category">
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              className={`filter-chip ${activeCategory === cat ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="popular-dishes__grid">
          {filteredDishes.map((dish) => (
            <DishCard dish={dish} key={dish.id} />
          ))}
        </div>
      </div>
    </section>
  )
}
