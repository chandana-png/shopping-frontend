import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" aria-label="Featured promotion">
      <div className="hero__slider">
        <div className="hero__slide hero__slide--active">
          <div className="hero__content">
            <h2 className="hero__title">ShopZone – Your one-stop shop</h2>
            <p className="hero__subtitle">Free delivery on millions of items. Low prices. Easy returns.</p>
            <a href="/browse" className="hero__cta">Shop now</a>
          </div>
          <div className="hero__visual" />
        </div>
      </div>
      <div className="hero__indicators">
        <button type="button" className="hero__dot hero__dot--active" aria-label="Slide 1" />
        <button type="button" className="hero__dot" aria-label="Slide 2" />
        <button type="button" className="hero__dot" aria-label="Slide 3" />
      </div>
    </section>
  )
}
