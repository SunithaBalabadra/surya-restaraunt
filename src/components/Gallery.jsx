import { galleryImages } from '../data/gallery'
import { useReveal } from '../hooks/useReveal'
import { handleImageError } from '../utils/imageFallback'
import './Gallery.css'

export default function Gallery() {
  const [ref, isVisible] = useReveal()

  return (
    <section className="gallery">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <p className="eyebrow">Food Showcase</p>
          <h2 className="section-heading">A look inside the kitchen.</h2>
        </div>

        <div className="gallery__grid">
          {galleryImages.map((img, idx) => (
            <div
              className={`gallery__item ${idx === 0 || idx === 5 ? 'gallery__item--tall' : ''}`}
              key={img.id}
            >
              <img src={img.src} alt={img.alt} loading="lazy" onError={handleImageError} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
