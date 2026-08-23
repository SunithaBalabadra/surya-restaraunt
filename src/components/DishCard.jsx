import { useDispatch } from 'react-redux'
import { addItem } from '../store/slices/cartSlice'
import { handleImageError } from '../utils/imageFallback'
import './DishCard.css'

export default function DishCard({ dish }) {
  const dispatch = useDispatch()

  return (
    <article className="dish-card">
      <div className="dish-card__image-wrap">
        <img src={dish.image} alt={dish.name} loading="lazy" onError={handleImageError} />
        <span className="dish-card__category">{dish.category}</span>
      </div>
      <div className="dish-card__body">
        <div className="dish-card__heading">
          <h3>{dish.name}</h3>
          <span className="dish-card__price">₹{dish.price}</span>
        </div>
        <p className="dish-card__desc">{dish.description}</p>
        <button className="btn btn-primary dish-card__add" onClick={() => dispatch(addItem(dish))}>
          Add to order
        </button>
      </div>
    </article>
  )
}
