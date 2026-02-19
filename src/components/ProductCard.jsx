import './ProductCard.css'

export default function ProductCard({ title, price, originalPrice, rating, reviewCount, imageUrl, imageAlt, prime }) {
  return (
    <article className="product-card">
      <a href="/product/1" className="product-card__link">
        <div className="product-card__image-wrap">
          {imageUrl ? (
            <img src={imageUrl} alt={imageAlt || title} className="product-card__image" loading="lazy" />
          ) : (
            <div className="product-card__placeholder" />
          )}
        </div>
        <div className="product-card__body">
          <h3 className="product-card__title">{title}</h3>
          {rating != null && (
            <div className="product-card__rating">
              <span className="product-card__stars">{'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}</span>
              <span className="product-card__reviews">{reviewCount}</span>
            </div>
          )}
          <div className="product-card__price">
            <span className="product-card__current">${price}</span>
            {originalPrice && (
              <span className="product-card__original">${originalPrice}</span>
            )}
          </div>
          {prime && (
            <span className="product-card__prime">Prime</span>
          )}
        </div>
      </a>
    </article>
  )
}
