import ProductCard from './ProductCard'
import './ProductGrid.css'

const shopByCategory = [
  { title: 'Electronics', key: 'electronics' },
  { title: 'Home & Kitchen', key: 'home' },
  { title: 'Fashion', key: 'fashion' },
  { title: 'Books', key: 'books' },
  { title: 'Toys & Games', key: 'toys' },
  { title: 'Sports', key: 'sports' },
]

const todayDeals = [
  { title: 'Wireless Bluetooth Earbuds - Noise Cancelling', price: '24.99', originalPrice: '49.99', rating: 4, reviewCount: 12453, prime: true, imageUrl: 'https://images.unsplash.com/photo-1598330663283-647c37b99c35?w=400&h=400&fit=crop', imageAlt: 'Wireless earbuds in charging case' },
  { title: 'Portable Power Bank 20000mAh - Fast Charging', price: '19.99', originalPrice: '35.99', rating: 5, reviewCount: 8921, prime: true, imageUrl: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop', imageAlt: 'Portable power bank' },
  { title: 'Stainless Steel Water Bottle - 32oz Insulated', price: '16.99', originalPrice: '29.99', rating: 4, reviewCount: 3421, prime: true, imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop', imageAlt: 'Stainless steel water bottle' },
  { title: 'LED Desk Lamp with USB Charging Port', price: '28.99', originalPrice: '45.00', rating: 4, reviewCount: 5672, prime: true, imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6b3bfab7347?w=400&h=400&fit=crop', imageAlt: 'Modern LED desk lamp' },
]

const topPicks = [
  { title: 'Smart Watch - Fitness Tracker, Heart Rate', price: '89.99', rating: 4, reviewCount: 22341, prime: true, imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop', imageAlt: 'Smart watch on wrist' },
  { title: 'Wireless Keyboard and Mouse Combo', price: '34.99', rating: 5, reviewCount: 15678, prime: true, imageUrl: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&h=400&fit=crop', imageAlt: 'Wireless keyboard and mouse' },
  { title: 'Organic Cotton Bed Sheet Set - Queen', price: '42.99', rating: 4, reviewCount: 8932, prime: true, imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=400&fit=crop', imageAlt: 'Cotton bed sheets' },
  { title: 'Noise Cancelling Over-Ear Headphones', price: '129.99', rating: 5, reviewCount: 4521, prime: true, imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop', imageAlt: 'Over-ear headphones' },
]

export default function ProductGrid() {
  return (
    <div className="product-grid">
      <section className="product-grid__section">
        <h2 className="product-grid__heading">Shop by Category</h2>
        <div className="product-grid__row product-grid__row--categories">
          {shopByCategory.map(({ title, key }) => (
            <a key={key} href={`/#${key}`} className="category-tile">
              <span className="category-tile__label">{title}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="product-grid__section product-grid__section--card">
        <h2 className="product-grid__heading">Today's Deals</h2>
        <a href="/deals" className="product-grid__see-more">See all deals</a>
        <div className="product-grid__row">
          {todayDeals.map((item, i) => (
            <ProductCard key={i} {...item} />
          ))}
        </div>
      </section>

      <section className="product-grid__section product-grid__section--card">
        <h2 className="product-grid__heading">Top picks for you</h2>
        <div className="product-grid__row">
          {topPicks.map((item, i) => (
            <ProductCard key={i} {...item} />
          ))}
        </div>
      </section>
    </div>
  )
}
